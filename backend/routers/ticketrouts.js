const express=require('express');
const router=express.Router();
const Ticket=require('../Model/ticket');
const {title}=require('node:process');

router.post('/',async(req,res)=>{
    try{
        const newTicket=new Ticket({
            title:req.body.title,
            description:req.body.description,
            priority:req.body.priority,
            createdBy:req.body.createdBy
        });
        const saveTicket=await newTicket.save();
        res.status(201).json(saveTicket);
    }catch(err){
    res.status(400).json({message:"Failed to save data"});
    }
})
router.get('/',async(req,res)=>{
    try{
        const data= await Ticket.find()
        res.json(data);
    }catch(err){
        res.status(500).json({message:"Failed to retrieve data"})
    }
})
router.patch('/:id',async(req,res)=>{
    try{
        const updateTicket=await Ticket.findByIdAndUpdate(
            req.params.id,req.body,{new:true}
        )
     res.json(updateTicket);
    } catch (err){
    res.status(400).json({message:"Error Updating Ticket"});
    }
});
router.delete('/:id',async(req,res)=>{
    try {
        const deletedTicket=await Ticket.findByIdAndDelete(req.params.id);
        res.json({message:"Ticket deleted successfully"});
    }catch(err){
        res.status(500).json({ message:"Error deleting ticket"});
    }
});
module.exports=router;


