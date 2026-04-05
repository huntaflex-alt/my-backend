const mysql = require('mysql2');

const db = mysql.createConnection({
host:'localhost',
user:'root',
password:'2@Change',
database:'counseling_db'
});

db.query("SELECT id FROM questions",(err,rows)=>{

rows.forEach(q=>{

db.query(
"INSERT INTO answers (question_id,answer_text,score) VALUES (?,?,?)",
[q.id,'Yes',1]
);

db.query(
"INSERT INTO answers (question_id,answer_text,score) VALUES (?,?,?)",
[q.id,'No',0]
);

});

console.log("Answers created");

});