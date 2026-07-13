/*
CAMPOS:
  name: String
  email: String
  password: String
  isVerified: Boolean
  loginAttempts: Number
  timeOut: Date
*/

import mongoose, { Schema, mongoose } from "mongoose";

const clientSchema = new mongoose.Schema({
    name: { type: String},
    email: { type: String},
    password: { type: String},
    isVerified: { type: Boolean},
    loginAttempts: { type: Number},
    timeOut: { type: Date }
},
{
    timestamps: true,
    strict: false
});

export default mongoose.model("clients", clientSchema);