const ticketvalidation=(req,res,next)=>{
        const {empid,title,description,priority,category}=req.body;
        if(!empid||!title||!description||!priority||!category){
            return res.status(400).json({
                message:"all the ticket fields are required"
            });
        }
        const validprio=["low","medium","high","critical"];
        if(!validprio.includes(priority.toLowerCase())){
               return res.status(400).json({
                message:"invalid priority"
            }); 
        }
        next();
};

module.exports={ticketvalidation};
