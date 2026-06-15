import React,{useEffect,useState} from 'react';
import axios from 'axios';
import './TicketList.css';

function TicketList(){
    const[item,setItem]=useState([]);
    const fetchItem=async()=>{
        try{
            const response=await axios.get('http://localhost:5000/api/Ticket');
            setItem(response.data);
        }catch{
           // console.error('Error fetching items:');
        }
    };
    useEffect(() => {
    fetchItem();
    window.addEventListener("TicketCreated", fetchItem);
    return () => {
        window.removeEventListener("TicketCreated", fetchItem);
    };
    }, []);
    const updateItem=async(id,newStatus)=>{
        try{
            await axios.patch(`http://localhost:5000/api/Ticket/${id}`,{status:newStatus});
            setItem(prevItem=>prevItem.map(item=>item._id===id?
                {...item,status:newStatus}:item));
        }catch(err){
            console.error("Error updating ticket:", err);
        }
    };
    const deleteItem=async(id)=>{
    try {
        await axios.delete(`http://localhost:5000/api/Ticket/${id}`);
        setItem(prevItem=>prevItem.filter(item=>item._id!==id));
    }catch(err){
        //console.error("Error deleting ticket:", err);
    }
};

    return(<div>
        {item.map((item) => (
            <div key={item._id}>
                <h3>{item.title}</h3>
                <p>Description: {item.description}</p>
                <p>Priority: {item.priority}</p>
                <p>Status: {item.status}</p>
                <p>Created By: {item.createdBy}</p>
                <div className='Ticket_Button'>
                    <button onClick={()=>updateItem(item._id,'Resolved')}>Resolved </button>
                    <button onClick={()=>updateItem(item._id,'Unresolved')}>Unresolved </button>
                    <button onClick={()=>deleteItem(item._id)}>DELETE</button>
                </div>

            </div>
        ))}

    </div>)
}
export default TicketList;
