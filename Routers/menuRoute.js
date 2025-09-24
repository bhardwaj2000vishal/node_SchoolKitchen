const express = require('express')
const router = express.Router();

const MenuItem = require('../models/menu');

router.post('',async (req,res)=>{
    try{
        const data = req.body;

        const newMenu = new MenuItem(data);

        const responce = await newMenu.save();

        res.status(200).json(responce);



    }catch(err){
        console.log('err->',err);
        res.status(500).json({Error:'server Error'});
    }
});


router.get('',async (req,res)=>{
    try{

           const data = await MenuItem.find();
            console.log('data is fatched');
            res.status(200).json(data);

    }catch(err){
        console.log('err->',err);
        res.status(500).json({Error:'server Error'});
    }
})

router.get('/:taste',async (req,res)=>{
    try{
        const foodTaste = req.params.taste;

        const responce = await MenuItem.find({taste:foodTaste});

        res.status(200).json(responce);

    }catch(err){
        console.log('err->',err);
        res.status(500).json({Error:'server Error'});
    }

})

router.put('/:id', async (req,res)=>{
    try{

    
    const foodId = req.params.id;
    const foodData = req.body;

    const updateFood = await MenuItem.findByIdAndUpdate(foodId, foodData,{
                new:true,
                runValidators:true
    });
    // const responce = MenuItem.findById(68d2a9105256edaa2efe6ac9)
        // console.log(foodId);

    if(!updateFood){
        res.json({message:'enter right id'});
    }
    res.json(updateFood);
    
}catch(err){
        console.log('err->',err);
        res.status(500).json({Error:'server Error'});
}
})

router.delete('/:id',async (req,res)=>{
    try{
        const foodId = req.params.id;

        const deleteFood = await MenuItem.findByIdAndDelete(foodId);

        if(!deleteFood){
            res.send({message:'id is invalide'});
        }

        res.status(200).json({message:"item is deleted"});

    }catch(err){
         console.log('err->',err);
        res.status(500).json({Error:'server Error'});
    }




})

// this is for testing purpose

module.exports = router;
