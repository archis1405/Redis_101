import express from "express";
import Redis from "ioredis";

const app = express();

app.use(express.json());

const redisClient = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

/**
 * Generally the keys corresponding to a banner is stores in a constants file, 
 * but here we are hardcoding the key for simplicity.
 */

const BANNER_KEY = "app:banner";

// Create a new key and set the banner message in Redis
app.post("/banner" , async (req, res) => {
    await redisClient.set(BANNER_KEY , req.body.message || "WELCOME");

    res.json({ 
        success: true , 
        message: "Banner message set successfully" 
    });
})

// Get the banner message from Redis
app.get("/banner" , async (req, res) => {
    const bannerMessage = await redisClient.get(BANNER_KEY);
    res.json({
        success: true , 
        message: bannerMessage || "No banner message set"
    })
});

// Delete the banner message from Redis
app.delete("/banner" , async (req, res) => {
    await redisClient.del(BANNER_KEY);
    res.json({
        success: true , 
        message: "Banner message deleted successfully"
    })
});

// To check if the Redis key exists or not 
/* Note : Before returning a key always check if the key exists or not, because if the key does not exist 
          and we try to get the value of the key, it will return null. So it is always a good practice 
          to check if the key exists or not before getting the value of the key.
*/
app.get("/banner/exists" , async (req, res) => {
    // The exists command returns 1 if the key exists and 0 if the key does not exist
    const exists = await redisClient.exists(BANNER_KEY);
    res.json({
        success: true , 
        exists: exists === 1 ? true : false
    })
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})