const express = require("express");
const axios = require("axios");
const db = require("./db");

const app = express();


app.get("/orders/:orderId", (req,res) =>
{
    const orderId = req.params.orderId;

    db.query("select*from orders where order_id = ?",
        [orderId],
        async (err,result) => {
            if(err){
                return res.status(500).json({error:"Database error"});
            }

            if(result.length == 0)
            {
                return res.status(404).json({message:"Order not found" });
            }
            const order = result[0];

             const userResponse = await axios.get(
                `http://localhost:8081/users/${order.user_id}`
             );
  
              
      await axios.post("http://localhost:4000/notify", {
        userId: order.user_id,
        message: `Order ${order.order_id} placed successfully`
      });

              res.json({
                orderId: order.order_id,
                product: order.product,
                user:   userResponse.data
             });
        }
);
    });
 app.listen(3000, () => {
    console.log("Order service running on port 3000");
 });
    


