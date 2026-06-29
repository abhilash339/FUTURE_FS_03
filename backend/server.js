const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Abhi@123",   // Put your MySQL password here
    database: "restaurantdb"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Restaurant API Running");
});

app.get("/foods", (req, res) => {

    const sql = "SELECT * FROM food";

    db.query(sql, (err, result) => {

        if (err) {
            res.send(err);
        } else {
            res.json(result);
        }

    });

});
app.post("/order", (req, res) => {

    const { total_amount } = req.body;

    const sql = `
        INSERT INTO orders (user_id, total_amount)
        VALUES (?, ?)
    `;

    db.query(sql, [null, total_amount], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Order Failed"
            });
        }

        res.json({
            message: "Order Saved Successfully"
        });

    });

});
app.listen(5000, () => {
    console.log("Server Running On Port 5000");
    console.log("Foods API Loaded");
});