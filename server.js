const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

mongoose.connect('mongodb://127.0.0.1:27017/fetch')
.then(()=>{console.log('the db is started...')})
.catch((err)=>{console.log('error:',err.message)});

const schema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    }
})
const User= mongoose.model('users',schema);

const app = express();
app.use(cors());

app.use(express.json());



app.get('/users',async(req,res)=>{
    const users = await User.find();
    res.json(users);
});

app.post('/users',async(req,res)=>{
    const {name,age} = req.body;

    if(!name || !age){
        return res.status(400).json({message:"name and age are required"})
    }

    const newUser = await User.create({name,age});

    res.json({
        message:"user added successfully",
        user:newUser,
    });
});

app.delete('/users',async(req,res)=>{
    try{
    const {dname} = req.body;

    const user = await User.findOne({name:dname});

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    console.log(user);

    const deluser = await User.findByIdAndDelete(user._id);

    res.json({
        success:true
    })
  }catch(err){
    console.log("errror",err.message);
  }
});

app.put('/users',async(req,res)=>{
    const {userto,upname,upage} =req.body;

    const user = await User.findOne({name:userto});

    if(!user){
            return res.status(404).json({message:"User not found"});
        }
    user.name = upname;
    user.age = upage;

    await user.save();

    res.json({
        updated:user
    })


})

app.listen(3000,()=>{
    console.log(`the app is running on http://localhost:3000`)
});