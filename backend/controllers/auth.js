const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const User=require('../models/Users');
const Invite=require('../models/Invite');
const Board=require('../models/Board');


const signJwt=(user)=>jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRY || 7*60*60});


exports.register=async(req,res)=>{
  try {
    const {name,email,password,inviteToken}=req.body;
    if(!name || !email || !password) return res.status(400).json({message:'Missing fields'});
    const existing=await User.findOne({email});

    if(existing) return res.status(400).json({message:'Email already used'});
    const salt=await bcrypt.genSalt(10);
    const hash=await bcrypt.hash(password,salt);
    const user=await User.create({name,email,password:hash});

    if(inviteToken) {
      const inv=await Invite.findOne({token:inviteToken});
      if(inv && inv.email===email){
        const board=await Board.findById(inv.board);
        if(board){
          board.members.push(user._id);
          board.invitedEmails=board.invitedEmails.filter(e=>e!==email);
          await board.save();
          user.boards.push(board._id);
          await user.save();
          await Invite.deleteOne({_id:inv._id});
        }
      }
    }

    const token=signJwt(user);
    const safeUser={id:user._id,name:user.name,email:user.email,role:user.role};
    res.json({user:safeUser,token});
  } catch (error) {
    console.error(error);
    res.status(500).json({message:'server error'});
  }
};

exports.login=async(req,res)=>{
  try {
    const {email,password}=req.body;

    if(!email || !password) return res.status(400).json({message:"missing fields"});

    const user=await User.findOne({email});
    if(!user) return res.status(400).json({message:'Invalid credentials'});

    const ok=await bcrypt.compare(password,user.password);
    if(!ok) return res.status(400).json({message:"Invalid Credentials"});

    const token=signJwt(user);
    const safeUser={id:user._id,name:user.name,email:user.email,role:user.role};
    res.json({user:safeUser,token});
  } catch (error) {
    console.error(error);
    res.status(500).json({message:'server error'});
  }
}