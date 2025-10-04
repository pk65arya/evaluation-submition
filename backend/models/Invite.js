const mongoose=require('mongoose');

const InviteSchema=new mongoose.Schema({
  board:{type:mongoose.Schema.Types.ObjectId,ref:'Board',required:true},
  email:{type:String,required:true,lowercase:true},
  token:{type:String,required:true},
  createdAt:{type:Date,default:Date.now},
  expiresAt:{type:Date}
});

module.exports=mongoose.model('Invite',InviteSchema);