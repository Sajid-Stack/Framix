import express from "express"
import { prisma } from "./db";
import { CreateAvatarSchema, CreateUserSchema } from "./types";


const app = express();
app.use(express.json());

app.post("/api/v1/signup", async (req, res) => {

    const {success , data} = CreateUserSchema.safeParse(req.body)

    if (!success){
        res.status(411).json({
            message: "Incorrect Credentials"
        })
    }

    const user = await prisma.user.create({
        data: {
            username : req.body.username, 
            password : req.body.password
        }
        
    })
    res.json({
        id: user.id
    })
})

app.post("/api/v1/signin", async (req, res) => {
    const {success , data} = CreateUserSchema.safeParse(req.body)
    if(!success){
        res.status(411).json({
            message: "Incorrect Credentials"
        })
    }

    const userIn = await prisma.user.findFirst({
        where:{
            username: data.username, // data is the parsed body from the request, data.username is the username from the request body. it is used to find the user in the database.
            password: data.password // data.password is the password from the request body. it is used to find the user in the database.
        }
    })

    if(!userIn){
        res.status(411).json({
            message : "User Not Found"
        })
    }

    return res.json({
        Message: "User Found",
        id: userIn.id
    })
})
   

app.post("/api/v1/avatar", (req, res) => {
    const {success , data} = CreateAvatarSchema.safeParse(req.body)

    if(!success){
        res.status(411).json({
            message: "Wrong Image"
        })
    }
})

app.post("/api/v1/video", (req, res) => {

})

app.get("/api/v1/video/:videoId", (req, res) => {

})

app.get("/api/v1/videos", (req, res) => {

})

app.get("/api/v1/me", (req, res) => {

})

app.get("/api/v1/models", (req, res) => {

})

app.get("/api/v1/avatar/:avatarId", (req, res) => {

})

app.get("/api/v1/avatars", (req, res) => {

})

