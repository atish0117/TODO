const mongoose = require('mongoose');

const TodoSchema= new mongoose.Schema({
    TextData:{ type: String, required: true},
    createAt: { type: Date, required: true,default: Date.now() },
    updetedAt:{ type: Date,required: true, default: Date.now() },
})


module.exports=mongoose.model("todoModel",TodoSchema);