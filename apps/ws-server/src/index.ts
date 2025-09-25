import { prismaClient } from '@repo/db/client';
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", async (ws) => {

    await prismaClient.user.create({
        data: {
            username: "websocket_user" + Math.floor(Math.random() * 1000).toString(),
        }
    })
    console.log("a user connected");
    ws.on("message", (message) => {
        console.log("received: %s", message);
    })
})


wss.on("listening", () => {
    console.log("WebSocket server is listening on ws://localhost:8080");
})

