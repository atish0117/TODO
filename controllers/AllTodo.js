const TodoModel = require('../modul/TodoSchema');

const allTodo =async(req, res)=>{
    try {
        const Todos =await TodoModel.find({});
        return res.status(200).json({
            success: true, 
            message: "All todos fetched successfully",
            data: Todos
        });

        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports = allTodo;