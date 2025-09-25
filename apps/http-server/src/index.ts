import express from "express"
import { prismaClient } from "@repo/db/client"
const PORT = 3002;
const app = express();


app.get("/", (req, res) => {
    res.json({ message: "Hello from the http server" })

})

app.get("/signup", async (req, res) => {
    // const username = req.body.username ""
    // ;
    const username = "http_user" + Math.floor(Math.random() * 1000).toString();
    const user = await prismaClient.user.create({

        data: {
            username
        }
    })

    res.json({ message: "user created", user });
})




app.listen(PORT, () => {
    console.log(`HTTP Server listening on port ${PORT}`);
})