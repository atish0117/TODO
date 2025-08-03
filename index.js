const express = require('express');
const dotenv = require('dotenv');
const app = express();
const DBconnect = require('./dbConnect');

const TodoRoutes = require('./routes/routes');
dotenv.config();
const port =process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

// maap routes
app.use("/api/v1",TodoRoutes)


DBconnect();

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})

