import { Schema, model } from 'mongoose';
import { TAGS } from '../constants/tags.js';
const notesSchema = new Schema(
  {
    title: {
      type: String,
      trim: true,
      required: true,
    },
    content: {
      type: String,
      trim: true,
      default: '',
    },
    tag: {
      type: String,
      enum: TAGS,
      default: 'Todo',
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true },
);
notesSchema.index({ userId: 1, tag: 1 });

export const Note = model('Note', notesSchema);
