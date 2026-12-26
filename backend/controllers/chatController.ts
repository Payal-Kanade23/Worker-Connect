import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import type { Request, Response } from 'express';
import { findUserById } from '../models/User.js';
import axios from 'axios';

export async function getAgentResponse(req:Request,res:Response):Promise<void>{
    try{
        const { message} = req.body;
const userId = req.jwtUser?.id;
      const role = req.jwtUser?.role;
      
        const existing = await findUserById(userId!)
        if(!existing){
             res.status(409).json({ error: 'User not found!' });
             return;
        }

       const response = await axios.post(
        `${process.env.PYTHON_API_URL}/chat`,
        {
          message: message.trim(),
          user_id: userId,
          role: role,
        },
        {
          timeout: 60000,
        }
      );

  

      
  





       
        

        res.status(201).json({
            success:true,
            message:"Agent Response Fetch  successfully!",
            response:response.data.answer
          
            
            
           
        })
          

    }catch(err){
        console.error(err);
    res.status(500).json({ error: 'Reqest failed' + err});
  
    }
}


 