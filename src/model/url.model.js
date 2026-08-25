import mongoose, { Schema } from "mongoose";

const UrlSchema = new Schema(
  {
    shortId: {
      type: String,
      required: true,
    },
    redirectUrl: {
      type: String,
      required: true,
      unique: true,
    },
    visitHistory: [{ timestamp: { type: Number, required: true } }],
  },
  { timestamps: true },
);

export const URLSchema = mongoose.model("url", UrlSchema);
