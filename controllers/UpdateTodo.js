const TodoModel = require('../modul/TodoSchema');

const updateTodo =async (req,res)=>{
    try {
        const {id,TextData} = req.body;
        // Validation
        if (!id || !TextData) {
            return res.status(400).json({
                success: false,
                message: "ID and TextData are required"
            });
        }
        // Find and update the todo
        const UpdateTodo = await TodoModel.findByIdAndUpdate(id,{TextData:TextData},{updetedAt: Date.now()},{ new: true });
        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: UpdateTodo
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }

}

module.exports = updateTodo;