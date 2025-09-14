import mongoose, { Schema, model, models } from "mongoose";
import bcrypt from "bcrypt";

export interface IUser extends mongoose.Document {
  name: string,
  email: string,
  password: string,
  _id: mongoose.Types.ObjectId,
  createdAt?: Date,
  updatedAt?: Date,
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", function (next) {
  if (!this.isModified("password")) return next();
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(this.password, salt);
  this.password = hash;
  next();
});


const User = models?.User || model<IUser>("User", userSchema);

export default User;


