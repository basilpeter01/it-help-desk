console.log('new ticket controller running......');
const { json } = require('express');
const fs=require('fs');
const path=require('path');
const filepath=path.join(__dirname,'../data/tickets.json');
const eventEmitter=require('../events/ticketevents.js');
let tickets=JSON.parse(fs.readFileSync(filepath,'utf8'));

let nextid=1;
let status='open';
const employees=[
    {id:"EMP001",name:'arun'},
    {id:'EMP008',name:'arjun'},
    {id:'EMP009',name:'lisa'},
    {id:'EMP999',name:'levi'}
];

tickets.forEach(t=>{
    const num=Number(t.id.slice(3));
    if(num>=nextid){
        nextid=num+1;
    }
});

const savetickets=()=>{
    fs.writeFileSync(filepath,JSON.stringify(tickets,null,2));
};

const createticket=(req,res)=>{
    
       const {empid,title,description,priority,category}=req.body;
   
       const employee=employees.find(e=>e.id===empid);
       
       if(!employee){
            return res.status(404).json({
                message:"employee not found"
           });
       }
       const ticket={employeeid:empid,id:"TKT"+String(nextid++).padStart(3,"0"),title:title,description:description,priority:priority,category:category,status:status};
       tickets.push(ticket);
        res.status(201).json(
        {
            message:"the ticket is created successfully",data:ticket
        }
       );
       savetickets();
       console.log("about to emit event");
       eventEmitter.emit('ticketcreated',ticket);
};

const filterticket=(req,res)=>{

   let result=tickets;
   const{priority,status,category}=req.query;
   if(status){
    result=result.filter(t=>t.status===status);
   }
   if(priority){
    result=result.filter(t=>t.priority===priority);
   }
   if(category){
    result=result.filter(t=>t.category===category);
   }
   res.json(result);
};

const getempticket=(req,res)=>{
    const empid=req.params.empid;
    const result=tickets.filter(t=>t.employeeid==empid);
    res.json(result);
};

const getticket=(req,res)=>{
    const id=req.params.id;
    const ticket=tickets.find(t=>t.id==id);
    if(!ticket){
        return res.status(404).json({
            message:"ticket not found"
        });
    }
    res.json(ticket);
    savetickets();
};

const deleteticket=(req,res)=>{
       const id = req.params.id;
       const index=tickets.findIndex(t=>t.id==id);//t is variable like an iterative which check each element.
       if(index===-1){
          return res.status(404).json({message:"ticket not found"});
       }
      const deleted=tickets.splice(index,1);//remove elements from array and return the deleted item.
       res.status(201).json(
        {
            message:"deleted the ticket successfully",data:deleted[0]
        }
       );
       savetickets();
};

const updatestatus=(req,res)=>{
    const id =req.params.id;
    const index=tickets.findIndex(t=>t.id==id);
    if(index==-1){
        return res.status(404).json({message:"ticket not found"});
    }
    const allowedstatus=[
        "open",
        "assigned",
        "in progress",
        "resolved",
        "closed"
    ];
    const newstatus=req.body.status;
    if(!allowedstatus.includes(newstatus)){
          return res.status(400).json({
            message:"invalid status"
          });
    }
    const ticket=tickets[index];
    ticket.status=newstatus;
    res.json({
        message:"updated successfully",data:ticket
    });
    savetickets();
};

const updatepriority=(req,res)=>{
    const id =req.params.id;
    const index=tickets.findIndex(t=>t.id==id);
    if(index==-1){
        return res.status(404).json({message:"ticket not found"});
    }
    const allowedpriority=[
        "low",
        "medium",
        "high",
        "critical"
    ];
    const newpriority=req.body.priority;
    if(!allowedpriority.includes(newpriority)){
          return res.status(400).json({
            message:"invalid priority"
          });
    }
    const ticket=tickets[index];
    ticket.priority=newpriority;
    res.json({
        message:"updated successfully",data:ticket
    });
    savetickets();
};
module.exports={createticket,filterticket,getticket,getempticket,deleteticket,updatestatus,updatepriority};