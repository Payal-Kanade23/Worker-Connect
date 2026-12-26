import { Request, Response } from "express";
import { checkInvoice, createInvoice, findInvoice } from "../models/Invoice.js";

import { logActivity } from "../models/ActivityLogger.js";

export const addInvoice = async(req: Request, res: Response)=>{
  try{

const bookId  = req.params.bookId as string;

const existing_invoice = await checkInvoice(bookId);
if(existing_invoice){
  res.status(200).json({
  success:true,
  message:"Invoice already exists",
  data:existing_invoice
})
}
const response = await createInvoice(bookId);

logActivity({
                  userId: req.jwtUser?.id ?? null,
                  userEmail: req.jwtUser?.email ?? null,
                  action:"accepted service request ",
                  entityType:"Worker",
                  entityId: req.jwtUser?.id,
                  description: `${req.method} ${req.originalUrl}`,
                  ipAddress: req.ip,
                  userAgent: req.get('user-agent'),
                  metadata: {
                    params: req.params,
                    query: req.query,
                  },
                });

res.status(200).json({
  success:true,
  message:"Invoice created successfully",
  data:response
})

  }catch(error){
res.status(500).json({
      message: "Failed to generate invoice"+error,
    });
  }
}