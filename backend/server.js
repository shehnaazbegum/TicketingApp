const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');

//initialise the express application
const app=express();
//activate cors middleware
app.use(cors());
app.use(express.json());
//connect to mongoDB
mongoose.connect('mongodb://localhost:27017/tdb').then(()=>console.log("Database /MongoDB connected")).catch(err=>console.log(err));
//use routes
const ticketRoute=require('./routers/ticketrouts');
app.use('/api/Ticket',ticketRoute);
app.listen(5000,()=>console.log("Server is running on port 5000"));