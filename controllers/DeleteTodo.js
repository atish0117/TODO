const TodoModel = require('../modul/TodoSchema');

const deleteTodo =async (req, res)=>{
    try {
        const {id} = req.body;

        console.log("id", id);
        // Validation
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "ID is required"
            });
        }
        // Find and delete the
        const deleteTodo= await TodoModel.findByIdAndDelete(id);
            return res.status(200).json({
                success: true,
                message: "Todo deleted successfully",
                data: deleteTodo
            });

        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        });
        
    }
}

module.exports = deleteTodo;