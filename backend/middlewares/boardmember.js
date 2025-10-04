const Board=require('../models/Board');

module.exports=function(){
  return async(req,res,next)=>{
    const boardId=req.params.boardId||req.params.id;

    if(!boardId) return res.status(400).json({message:'Board id required'});
    const board=await Board.findById(boardId);
    if(!board) return res.status(404).json({message:'Board not found'});

    const uid=req.user._id.toString();
    const isMember=board.members.map(m=>m.toString()).includes(uid);
    const isOwner=board.owner.toString()===uid;

    if(!isMember && !isOwner) return res.status(403).json({message:'You are not a member of this board'});

    req.board=board;
    next();
    }
}