import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./routes/v1/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";


//we add this two lines of codes for the static serving 


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve()



//this is middleware that will parse the JSON bodies 
if(process.env.NODE_ENV !== "production") {

  app.use(
  cors({
  origin:"http://localhost:5173",
})
);

}



app.use(express.json());
app.use(rateLimiter);


//this is a simple  custom middleware
// app.use((req, res, next)=>{
//   console.log(`Req method is ${req.method} and the URL is ${req.url}`);
//   next()
// })

app.use("/api/v1/notes", notesRoutes);

// if (process.env.NODE_ENV === "production") {
  // app.use(express.static(path.join(__dirname, "../FRONTEND/dist")));
  // app.get('/:path(.*)', (req, res) => {
  //   res.sendFile(path.join(__dirname, '../FRONTEND/dist/index.html'));
  // });
// }


connectDB().then(() =>{
  app.listen(PORT, () => {
  console.log("server started on PORT:", PORT);
});

});