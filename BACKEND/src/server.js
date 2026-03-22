import express from "express";
import notesRoutes from "./routes/v1/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

import cors from "cors";
//we add this two lines of codes for the static serving 


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;




//this is middleware that will parse the JSON bodies 
app.use(
  cors({
  origin:"http://localhost:5173",
})
);


app.use(express.json());
app.use(rateLimiter);


//this is custom middleware
// app.use((req, res, next)=>{
//   console.log(`Req method is ${req.method} and the URL is ${req.url}`);
//   next()
// })

app.use("/api/v1/notes", notesRoutes);



connectDB().then(() =>{
  app.listen(PORT, () => {
  console.log("server started on PORT:", PORT);
});

});