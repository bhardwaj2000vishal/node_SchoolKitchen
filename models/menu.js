const mongoose = require('mongoose')

const menuItemSchema = new mongoose.Schema({
    name:{
        type:String,
        require: true 
    },
    price:{
        type:Number,
        default:10
    },
    taste:{
        type:String,
        enum:['sweet','spicy','saur'],
        require:true 
    },
    is_drink:{
        type:Boolean,
        dafault:false 
    },
    ingredients:{
        type:[String],
        default:[]
    },
    num_sales:{
        type:Number,
        require:true 
    }
});

const MenuItem = mongoose.model('menyItem',menuItemSchema);

module.exports = MenuItem;