const todoModel = require('../modul/TodoSchema');

const addTodo= async(req,res)=>{
try {
    const {TextData}=req.body
    // const TextData=req.body.TextData

    //validetion
    if(!TextData){
        return res.status(400).json({
            success:false,
            message:"TextData is required"
        })
    }
    //create todo
    const todo=await todoModel.create({
        TextData 
    })
    return res.status(200).json({
        success:true,
        message:"Todo added successfully",
        data:todo
    })


} catch (error) {
    return res.status(500).json({
        success:false,
        message:"Internal server error",
        error:error.message
    })
}

}

module.exports=addTodo;

