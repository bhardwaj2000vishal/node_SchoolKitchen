const mongoose = require('mongoose');

const mongooseURL = 'mongodb://localhost:27017/schoolKitchen';

mongoose.connect(mongooseURL);

const db = mongoose.connection;

db.on('connected',()=>{
    console.log('Database is Connected');
});
db.on('error',()=>{
    console.error('MongoDb Connection Error',err);
});
db.on('disconnected',()=>{
    console.log('Mongodb got disconnected');
})

module.exports = db;