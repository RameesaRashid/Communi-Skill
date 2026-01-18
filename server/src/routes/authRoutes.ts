import express from 'express';
import { 
  register, 
  login, 
  getMe, 
  getDashboardStats, 
  googleLogin,
  facebookLogin // Added this import
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

/**
 * @route   POST /api/v1/auth/register
 * @desc    Standard email/password registration
 */
router.post('/register', register);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Standard email/password login
 */
router.post('/login', login);

/**
 * @route   GET /api/v1/auth/me
 * @desc    Get current user profile (Protected)
 */
router.get('/me', protect, getMe);

/**
 * @route   GET /api/v1/auth/dashboard-stats
 * @desc    Get user-specific dashboard data (Protected)
 */
router.get('/dashboard-stats', protect, getDashboardStats);

/**
 * @route   POST /api/v1/auth/google-login
 * @desc    Verify Google ID Token from popup and login/register
 */
router.post('/google-login', googleLogin);

/**
 * @route   POST /api/v1/auth/facebook-login
 * @desc    Verify Facebook Access Token from popup and login/register
 */
router.post('/facebook-login', facebookLogin);

export default router;