import express from "express";
import Redis from "ioredis";
import mongoose from "mongoose";

const app = express();
/* 
    This is a redis client to connect to Redis server
    This client expects the Redis server to be running and we need to 
    provide the connection details to connect to the Redis server i.e. the url of the Redis server, 
    the port number and the password if any.

*/
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379'); 

app.get("/redis" , async(req,res) => {
    const value = await redis.ping();
    res.json({ redis: `Redis replied with: ${value}`});
})

app.get("/mongo" , async(req,res) => {
    const url = process.env.MONGO_URL || 'mongodb://localhost:27017/dummyDB';

    if(mongoose.connection.readyState === 0){
        await mongoose.connect(url);
    }

    res.json({ 
        mongo: `MongoDB connection state: ${mongoose.connection.readyState}` , 
        database: mongoose.connection.name
    });
     
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})