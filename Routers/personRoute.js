const express = require('express')
const router = express.Router();
const person = require('../models/person');
router.post('', async (req,res)=>{
    try{
        const data = req.body;
        // const newPerson = new Person(data);
         const newPerson = new person(data);
        const responce = await newPerson.save();

        console.log('Data is saved');

        res.status(200).json(responce);

    }
    catch(err){
        console.log('Error->',err);
        res.status(500).json({Error: 'Internal Server Error'});
    }

});

router.get('', async (req,res)=>{
    try{
            const data = await person.find();
            console.log('data is fatched');
            res.status(200).json(data);
    }
    catch(err){
        console.log('Err->',err);
        res.status(500).json({Error:'Internal Server Error'});
    }
});


router.get('/:workType', async (req,res)=>{
    try{

        const workData = req.params.workType;
        const responce = await person.find({work:workData});
        console.log('data is fatched');
        res.status(200).json(responce)
    }
    catch(err){
    console.log("Error->",err);
    res.status(404).json({Error:'unable to get data'});
    }
})
 
router.put('/:id',async (req,res)=>{
    try{

        const personId = req.params.id;
        const personData = req.body;
        
        const updatePerson = await person.findByIdAndUpdate(personId,personData,{
            new:true,
            runValidators:true

        });
        
        if(!updatePerson){
            res.status(404).json({Error:'person not found'});
        }
      
        res.send(updatePerson);
        
    }
    catch(err){
        console.log('erroe->',err);
        res.status(500).json({Error:'server erroe'});
    }

})

router.delete('/:id',async (req,res)=>{

    try{

        const personId = req.params.id;
        
        const deletePerson = await person.findByIdAndDelete(personId);
        
        if(!deletePerson){
            res.status(404).json({Error:'person not found'});
            
        }
        
        res.status(200).json({data:'person is deleted successfully'});
    }
    catch(err){
        console.log('err->',err);
        res.status(500).json({Error:'server Error'})
    }

})


module.exports = router;
