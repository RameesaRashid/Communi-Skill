import type { Request, Response } from 'express';
import User from '../models/User.js';
import type { IUser } from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';

// Initialize Google OAuth2Client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * Helper to create JWT
 * Safely checks for JWT_SECRET to avoid runtime crashes
 */
const createToken = (id: string) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is missing from the .env file");
  }
  return jwt.sign({ id }, secret, { expiresIn: '1d' });
};

/**
 * GOOGLE LOGIN
 */
export const googleLogin = async (req: Request, res: Response) => {
  const { token } = req.body;

  const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID as string;

  if (!GOOGLE_CLIENT_ID) {
    return res.status(500).json({ message: "Google Client ID is not configured on server" });
  }

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID, 
    });

    const payload = ticket.getPayload();
    
    if (!payload || !payload.email) {
      return res.status(400).json({ message: "Invalid Google token or email missing" });
    }

    const email: string = payload.email;
    const name: string = payload.name || "Google User";
    const googleId: string = payload.sub;

    let user = await User.findOne({ email });

    if (!user) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(Math.random().toString(36).slice(-10), salt);

      user = await User.create({
        name: name,
        email: email, 
        googleId: googleId,
        password: hashedPassword,
        credits: 5,
        role: 'user'
      });
    }

    const appToken = createToken(user._id.toString());

    return res.status(200).json({
      token: appToken,
      user: {
        id: user._id,
        name: user.name,
        credits: user.credits,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Google Auth Error:", error);
    return res.status(400).json({ message: "Google authentication failed" });
  }
};

/**
 * FACEBOOK LOGIN
 */
export const facebookLogin = async (req: Request, res: Response) => {
  const { accessToken, userID } = req.body;

  try {
    const url = `https://graph.facebook.com/v12.0/me?fields=id,name,email&access_token=${accessToken}`;
    const fbResponse = await axios.get(url);
    const { email, name, id } = fbResponse.data;

    if (!email) {
      return res.status(400).json({ message: "Facebook email not found" });
    }

    let user = await User.findOne({ email });

    if (!user) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(Math.random().toString(36).slice(-10), salt);

      user = await User.create({
        name: name,
        email: email,
        facebookId: id,
        password: hashedPassword,
        credits: 5,
        role: 'user'
      });
    }

    const appToken = createToken(user._id.toString());

    return res.status(200).json({
      token: appToken,
      user: {
        id: user._id,
        name: user.name,
        credits: user.credits,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Facebook Auth Error:", error);
    return res.status(400).json({ message: "Facebook authentication failed" });
  }
};

/**
 * STANDARD REGISTER
 */
export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, skillsToTeach, skillsToLearn } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      skillsToTeach,
      skillsToLearn,
      credits: 5
    });

    const token = createToken(user._id.toString());
    res.status(201).json({ token, user: { id: user._id, name: user.name, credits: user.credits } });
  } catch (error) {
    res.status(500).json({ message: "Server error during registration" });
  }
};

/**
 * STANDARD LOGIN
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

    const token = createToken(user._id.toString());
    res.status(200).json({ 
      token, 
      user: { id: user._id, name: user.name, credits: user.credits, role: user.role } 
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during login" });
  }
};

/**
 * GET CURRENT USER DATA
 */
export const getMe = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('enrolledCourses')
      .populate('completedCourses') as IUser | null; // Added to keep frontend profile in sync
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user identity" });
  }
};

/**
 * GET DASHBOARD STATS (Solidified for Finished Lessons Logic)
 */
export const getDashboardStats = async (req: any, res: Response) => {
  try {
    const user = await User.findById(req.user.id)
      .populate({
        path: 'enrolledCourses',
        select: 'title description category instructor',
        populate: { path: 'instructor', select: 'name' }
      })
      .populate({
        path: 'completedCourses', // NEW: Finished Lessons
        select: 'title description category instructor',
        populate: { path: 'instructor', select: 'name' }
      })
      .populate('createdCourses') as IUser | null;;
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      enrolled: user.enrolledCourses,     // Active
      completed: user.completedCourses,   // NEW: Finished
      teaching: user.createdCourses,     // Mentor Studio
      credits: user.credits
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({ message: "Error fetching dashboard statistics" });
  }
};