const express=require('express');
const router=express.Router();

const auth=require('../middlewares/auth');
const boardMember=require('../middlewares/boardmember');

const {createBoard,getBoards,getBoard}=require('../controllers/board');

router.use(auth);

router.post('/',createBoard);
router.get('/',getBoards);
router.get('/:id',boardMember(),getBoard);


module.exports=router;