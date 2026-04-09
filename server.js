const express = require("express");
const app = express();

app.use(express.json());

let colleges = [
    {
        id: 1,
        name: "IIT Bombay",
        location: "Mumbai",
        courses: ["CSE", "ECE"],
        ranking: 1,
        fees: 200000
    }
];

app.post("/colleges", (req, res) => {
    const newCollege = {
        id: colleges.length + 1,
        ...req.body
    };
    colleges.push(newCollege);
    res.status(201).json(newCollege);
});

app.get("/colleges", (req, res) => {
    res.json(colleges);
});

app.get("/colleges/:id", (req, res) => {
    const college = colleges.find(c => c.id == req.params.id);
    if (!college) return res.status(404).json({ message: "Not Found" });
    res.json(college);
});

app.put("/colleges/:id", (req, res) => {
    const index = colleges.findIndex(c => c.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: "Not Found" });

    colleges[index] = { ...colleges[index], ...req.body };
    res.json(colleges[index]);
});

app.delete("/colleges/:id", (req, res) => {
    const index = colleges.findIndex(c => c.id == req.params.id);
    if (index === -1) return res.status(404).json({ message: "Not Found" });

    const deleted = colleges.splice(index, 1);
    res.json(deleted[0]);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});