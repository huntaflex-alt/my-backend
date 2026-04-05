const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req,res)=>{

  db.query("SELECT * FROM expertise",(err,results)=>{

    if(err){
      console.log("DB ERROR:", err);
      return res.status(500).json({ error: err });
    }

    console.log("EXPERTISE RESULTS:", results); // 🔥 DEBUG

    // 🔥 ALWAYS RETURN ARRAY
    if(!results || results.length === 0){
      return res.json([]);
    }

    res.json(results);

  });

});


module.exports = router