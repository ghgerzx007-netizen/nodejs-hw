import { Schema, model } from 'mongoose';
export const userSchema = new Schema(
  {
    username: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      unique:true,
      require:true,
      trim:true,
    },
    password:{
      type:String,
      require:true,
      min: 8,
    }
  },
  { timestamps: true },
);
userSchema.pre('save', function(){
    if(!this.username){
      this.username = this.email;
    }
  }),
  userSchema.methods.toJson = function(){
    const obj = this.toObject();
    delete obj.password;
    return obj;
  };

export const User = model('User', userSchema);
