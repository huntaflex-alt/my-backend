const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '2@Change',
  database: 'counseling_db'
});

const questions = [
{
assessment_id:1,
questions:[
"I spend more time watching sexual content than intended",
"I feel unable to control my sexual urges",
"My sexual habits affect my responsibilities",
"I hide my sexual habits from others",
"I feel guilt after engaging in sexual content",
"I stay up late watching sexual content",
"My relationships suffer due to sexual habits",
"I use sexual content to escape stress",
"I feel anxious when I cannot access sexual content",
"I spend money on sexual content",
"I feel ashamed of my habits",
"I have tried to stop but failed",
"I neglect responsibilities due to this habit",
"I prefer online sexual content to real intimacy",
"I feel my behavior is compulsive"
]
},
{
assessment_id:4,
questions:[
"I feel nervous frequently",
"I worry excessively about small issues",
"I struggle to relax",
"I feel restless",
"I feel fear without reason",
"I experience physical symptoms like sweating",
"I avoid situations due to anxiety",
"I overthink situations",
"I feel overwhelmed by worry",
"I struggle to concentrate",
"I fear something bad will happen",
"I feel tension throughout the day",
"I have panic-like symptoms",
"I struggle to control worrying",
"I feel anxiety affects daily life"
]
}
];

questions.forEach(test=>{
test.questions.forEach((q,i)=>{

db.query(
"INSERT INTO questions (assessment_id,question_text,question_order) VALUES (?,?,?)",
[test.assessment_id,q,i+1]
);

});
});

console.log("Questions Inserted");
db.end();