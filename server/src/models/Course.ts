import mongoose, { Schema, Document } from 'mongoose';

const CourseSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  instructor: { type: Schema.Types.ObjectId, ref: 'User', required: true }, // Referencing, not defining
  enrolledStudents: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  cost: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Course || mongoose.model('Course', CourseSchema);