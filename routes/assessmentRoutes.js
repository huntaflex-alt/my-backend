const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/assessments', (req,res)=>{
db.query("SELECT * FROM assessments",(err,data)=>{
res.json(data);
});
});

router.get('/questions/:id',(req,res)=>{
db.query(
"SELECT * FROM questions WHERE assessment_id=?",
[req.params.id],
(err,data)=>{
res.json(data);
});
});

router.post('/submit',(req,res)=>{

const {assessment_id,score} = req.body;

db.query(
"INSERT INTO user_results (assessment_id,score) VALUES (?,?)",
[assessment_id,score],
()=>res.json({message:"Saved"})
);

});

/* -----------------------------
THERAPIST RECOMMENDATION
----------------------------- */

router.get('/recommend/:assessmentId/:score',(req,res)=>{

  const {assessmentId, score} = req.params;

  db.query(
    "SELECT specialization FROM assessments WHERE id=?",
    [assessmentId],
    (err,result)=>{

      if(err) return res.status(500).send(err);

      const specialization = result[0].specialization;

      db.query(
        "SELECT * FROM therapists WHERE specialization LIKE ? ORDER BY RAND() LIMIT 1",
        [`%${specialization}%`], 
        (err,data)=>{

          if(err) return res.status(500).send(err);

          res.json(data[0]);

        });

    });

});


module.exports = router;