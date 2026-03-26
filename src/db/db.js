const mongoose=require("mongoose");

async function connectDB(){
  await  mongoose.connect(process.env.MongoDB_Key)
  console.log("db connected");
}

module.exports=connectDB