// import Redis from "ioredis"
// import dotenv from "dotenv";

// dotenv.config();

// export const redis = new Redis(process.env.REDIS_URL);
// await redis.set('foo', 'bar');

import Redis from "ioredis";
import dotenv from "dotenv";

dotenv.config();

export const redis = new Redis(process.env.REDIS_URL, {
  tls: {
    rejectUnauthorized: false,
  },
});

redis.on("connect", () => {
  console.log("✅ Connected to Upstash Redis");
});

redis.on("error", (err) => {
  console.error("❌ Redis Error:", err.message);
});
