require('dotenv').config();

const express=require('express');
const mongoose=require('mongoose');
const cors=require("cors");

const authRoutes=require('../backend/routes/auth');
const boardroutes=require('../backend/routes/boards');

const app=express();
app.use(express.json());

app.use(cors({origin:process.env.FRONTEND_URL|| '*'}));

app.use('/api/auth',authRoutes);
app.use('/api/boards',boardroutes);

const PORT=process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(PORT,()=>console.log('server running ...'))).catch(err=>console.error('mongo failed to connect'));