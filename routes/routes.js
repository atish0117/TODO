const express = require('express');
const routes =express.Router();


const addTodo =require("../controllers/addTodo");
const updateTodo = require("../controllers/UpdateTodo");
const allTodo = require("../controllers/AllTodo");
const deleteTodo = require("../controllers/DeleteTodo");
// Add Todo route
routes.post("/addtodo",addTodo);
routes.put("/updatetodo",updateTodo);
routes.get("/alltodo",allTodo);
routes.delete("/deletetodo",deleteTodo);


module.exports = routes;