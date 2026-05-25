import { createClient } from "redis";

export const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
  console.log("Redis Error:", err);
});

export const connectRedis = async () => {

  try {

    await redisClient.connect();

    console.log("Redis Connected");

  } catch (error) {

    console.log("Redis Connection Failed");
  }
};

export const disconnectRedis = async () => {

  try {

    await redisClient.disconnect();

    console.log("Redis Disconnected");

  } catch (error) {

    console.log("Redis Disconnect Failed");
  }
};