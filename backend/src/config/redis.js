import { createClient } from "redis";
import config from "./env.js";

class RedisConfig {
    static client = createClient({
        url: config.redis.url,
    });

    static  async connect() {
        try {
            if (this.client.isOpen) {
                console.log("Redis is already connected");
                return;
            }

            await this.client.connect();

            console.log("Redis connected successfully");
        } catch (error) {
            console.error("Failed to connect Redis", error.message);
            throw error;
        }
    }

    static async disconnect() {
        try {
           if (!this.client.isOpen) return;

           await this.client.close();
           console.log("Redis disconnected successfully");
        } catch (error) {
            console.error("Failed to disconnect Redis:", error.message);
            throw error;
        }
    }
}

RedisConfig.client.on("error", (err) => {
    console.error("Redis Client Error", err);
});

export default RedisConfig;