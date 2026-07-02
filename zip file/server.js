const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dharanibalaji07#",   // your mysql password
  database: "contactDB"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("MySQL Connected");
});

// route
app.post("/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  const sql = "INSERT INTO contacts (name,email,subject,message) VALUES (?,?,?,?)";

  db.query(sql, [name, email, subject, message], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error");
    } else {
      res.send("Message saved to MySQL");
    }
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));