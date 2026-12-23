const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);



require("dotenv").config();
const express=require("express")
const connectDB = require("./config/database")



const app=express();
const cookieParser=require("cookie-parser")
const cors=require("cors");


app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
  
app.use(express.json());
app.use(cookieParser());

const authRouter=require("./routes/auth");
const profileRouter=require("./routes/profile");
const requestRouter=require("./routes/request");
const userRouter=require("./routes/user");

app.use("/",authRouter);
app.use("/",profileRouter);
app.use("/",requestRouter);
app.use("/",userRouter); 

connectDB()
    .then(() => {
        console.log("Connected to the database");

        app.listen(3000, () => {
            console.log("Server is listening successfully on port 3000");
        });
    })
    .catch((err) => {
        console.log("Cannot connect to the database:", err.message);
    });
