import app from './app';
import { connectDB } from './utils/db';


const start = async() => {
  
  await connectDB();
  
  app.listen(3000, ()=>{
    console.log("The server is up")
  })
}

start();