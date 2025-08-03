const mongoose = require('mongoose');

const DBconnect = () => {
    mongoose.connect("mongodb://127.0.0.1:27017/TODOMERN10_12",{
        useNewUrlParser: true,
        useUnifiedTopology: true,
    }).then(()=>console.log('Database connected successfully'))
    .catch((err) => console.error('Database connection error:', err));
}
    

module.exports = DBconnect;