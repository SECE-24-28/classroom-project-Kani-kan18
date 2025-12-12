const express=require('express');
const mongoose=require('mongoose');
const car =require('cors');
const { Timestamp } = require('mongodb');
require('dotenv').config();

const app=express();

app.use(cors());
app.use(express.json());

const postSchema=new mongoose.Schema({
    title:{type:String,required:true},
    content:{type:String,required:true},
    author:{type:String,default:'Anonymous'}
},{Timestamp:true});

app.post('/api/posts',async(requestAnimationFrame,res)=>{
    try{
        const{title,content,author}=requestAnimationFrame.body;
        if(!title||!content){
            return res.status(400).json({
                success:false,
                message:'title and content are required'
            });
        }
        const post=new Post({
            title,
            content,
            author:author||'Anonymous'
        });
        const savedPost=await post.save();
        res.status(201).json({
            success:true,
            message:'Post created successfully!',
            post:savedPost
        });
    }
})