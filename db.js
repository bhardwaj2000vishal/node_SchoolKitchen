const mongoose = require('mongoose');
require('dotenv').config();
// const mongooseURL = process.env.MONGODB_URL_local;
const mongooseURL = process.env.MONGODB_URL;
mongoose.connect(mongooseURL);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log('Database is Connected');
});
db.on('error',()=>{
    console.log('MongoDb Connection Error',Error);
});
db.on('disconnected',()=>{
    console.log('Mongodb got disconnected');
})

module.exports = db;