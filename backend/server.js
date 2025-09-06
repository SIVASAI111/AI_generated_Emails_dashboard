import express from "express";
import runAll from "./runall.js";
import cors from "cors";
import connectDB from "./config/db_connection.js"

import dashboardRoutes from "./routes/dashboardroute.js";


const PORT= process.env.PORT || 4000;




const app= express();

//middle ware
app.use(express.json());
app.use(cors());




// server checking 
app.get("/",(req,res)=>{
    res.send(` checking succcessfully ${PORT} `);
});
app.use("/api/dashboard", dashboardRoutes);


//server conecting

app.listen(PORT,async()=>{
    console.log(`server running at port ${PORT}`);
    await connectDB();
    await runAll();

  //   cron.schedule("*/10 * * * *", async () => {
  //   console.log("⏰ Scheduled job started: Fetch + Enrich emails");
  //   await fetchEmails();
  //   await enrichEmails();
  //   console.log("✅ Scheduled job finished");
  // });
});