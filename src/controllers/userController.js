import { User } from "../models/user.js";
import { saveFileToCloudinary } from "../utils/saveFileToCloudinary.js";

export const updateAvatar = async(req,res)=>{
  const {file,user} = req;
   const result =  saveFileToCloudinary(file.buffer,user);
  const updatedUser = await User.findOneAndUpdate(
    { _id: req.user._id},
  { avatar: result.secure_url},
  { returnDocument: "after" }
  );
  res.status(200).json({ url: updatedUser.avatar });
};

