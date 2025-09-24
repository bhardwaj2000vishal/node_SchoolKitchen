// const mongoose = require('mongoose')

// const personSchema = new mongoose.Schema({
const mongoose = require('mongoose')

const personSchema = new mongoose.Schema({
  name:{
    type:String,
    require:true

  },
  age:{
    type:Number,
    require:true 
  },
  work:{
    type:String,
    enum:['chef','manager','waiter'],
    require:true
  },
  mobile:{
    type:String,
    require:true 
  },
  email:{
    type:String,
    unique:true,
    required:true 
  },
   address:{
        type:String
    },
    salary:{
        type:Number,
        require:true
    }


});

const person = mongoose.model('person',personSchema);

module.exports = person;