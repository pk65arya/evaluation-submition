const Board=require('../models/Board');
const user=require('../models/Users');

exports.createBoard=async(req,res)=>{
  try {
    const {title,description}=req.body;
    if(!title) return res.status(400).json({message:"Title required"});
    const board=await Board.create({title,description,owner:req.user._id,members:[req.user._id]});
    req.user.boards.push(board._id);
    await req.user.save();
  } catch (error) {
    console.error(error);
    res.status(500).json({message:'server error'});
  }
};


exports.getBoards=async(req,res)=>{
  try {
    const boards=await Board.find({members:req.user._id}).select('-columns');
    res.json(boards);
  } catch (error) {
    console.error(error);
    res.status(500).json({message:"server failed"});
  }
};

exports.getBoard=async (req,res)=>{
  res.json(req.board);
}