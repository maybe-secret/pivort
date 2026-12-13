import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxLength: [50, "Name can not exceed 50 characters"],
    },
    email: {
      type: String,
      require: [true, "Email address is required"],
      unique: [true, "Email address already exist"],
      trim: true,
      maxLength: [80, "Email address can not exceed 80 characters"],
    },
    password_hash: {
      type: String,
      required: [true, "Password is required"],
      minLength: [8, "Password hash must contain min 8 characters"],
    },
    profile_image: {
      type: String,
    },
    is_admin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
