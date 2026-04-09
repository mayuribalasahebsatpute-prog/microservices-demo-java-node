
const express = require("express");
const app = express();

app.use(express.json());

app.post("/notify",(req,res) => {
    const { userId, message} = req.body;


 console.log(`Notification send to user ${userId}: ${message}`);

    res.json({ status:"SENT"});
});

app.listen(4000, () =>
{
     console.log("Notification service running on port 4000");
     
})