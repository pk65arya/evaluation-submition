const mongoose=require('mongoose');

const ColumnSchema=new mongoose.Schema({
  title:{type:String,required:true},
  order:{type:Number,default:0},

},{_id: true});

const BoardSchema=new mongoose.Schema({
  title:{type:String,required:true},
  description:String,
  owner:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  members:[{type:mongoose.Schema.Types.ObjectId,ref:'User'}],
  columns:[ColumnSchema],
  invitedEmails:[{type:String}]
},{timestamps:true});

module.exports=mongoose.model('Board',BoardSchema);