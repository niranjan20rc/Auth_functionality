import express from "express";
import auth_db from "../models/auth.js";


export const getUsers = async(req,res,next)=>{
    try{
        const userInfo = await auth_db.find();
        res.json(userInfo); 
    }
    catch(error){
        res.json(error.message);
    }
}

export const signIn=async(req,res,next)=>{
    try{
   
    const {name,password} = req.body;
    if(!name || !password){
      return res.json("Input Field Required");
    }
  const isExist = await auth_db.findOne({name});  
    if(isExist){
     return  res.json("User Already Exist");
    }
    
    else{
      await auth_db.create({name,password}); 
      return  res.json("ok");
    }
    }

    catch(error){
        res.json(error.message);
    }
}


export const logIn=async (req,res,next) => {
    try{
    const {name,password} = req.body;
    if(!name || !password){
      return res.json("Input Field Required");
    }
  const isExist = await auth_db.findOne({name});  
  if(!isExist){
    return res.json("User Not Found")
  }  
  if(isExist && isExist.password===password){
     return  res.json("ok");
    }
    
    else{
      return  res.json("Invalid Credential");
    }
    }

    catch(error){
        res.json(error.message);
    }
    
}
