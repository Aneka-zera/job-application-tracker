const express=require('express')
const jwt=require('jsonwebtoken')
const app=express()
const cors=require('cors')
app.use(express.json())
// In your backend index.js
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
const{PrismaClient}=require('@prisma/client')
const prisma=new PrismaClient()

const{CreateUser,SigninUser,Createjob}=require("./types")

const authenticate = async (req, res, next) => {
    const token = req.headers.authorization
    
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    try {
        const decoded = jwt.verify(token, "123random");
        const user = await prisma.user.findUnique({ where: { id: decoded.id } });
        
        if (!user) {
            return res.status(401).json({ message: "Invalid token" });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid token" });
    }
};



app.post('/signup',async function(req,res){
    //const{success,data}=CreateUser.safeParse(req.body)
    //if(!success) return res.status(400).json(data)
    const { email, password, name } = CreateUser.parse(req.body);
    const existinguser=await prisma.user.findUnique({
        where:{
            email:email}
    
    })
    if(existinguser) return res.status(400).json({message:"Email already exists"})
        const user=await prisma.user.create({
    data:{
        email,
        password,
        name


    }
    
    })
    res.json({
        message:"User created successfully",
    })

})
app.post("/signin",async function(req,res){
    const {email,password}=SigninUser.parse(req.body);
    const user=await prisma.user.findUnique({
        where:{
            email:email
        }
    })
    if(!user) return res.status(400).json({message:"Invalid email or password"})
    if(user.password!=password)
    {
        return res.status(401).json({message:"incorrect password"})

    }
    const token=jwt.sign({id:user.id},"123random")
    res.json({token})
})
app.get('/protected', authenticate, async (req, res) => {
    res.json({ 
        message: "Authenticated successfully",
        user: {
            id: req.user.id,
            email: req.user.email
            
        }
    });
});

app.get("/jobs",authenticate,async function(req,res){
    const jobs=await prisma.job.findMany({
        where:{
            userId:req.user.id
        },
        orderBy:{
            appliedDate:'desc'
        }
    })
    res.json(jobs)

    })
app.post("/jobs",authenticate,async function(req,res){
    const {title,company,status,appliedDate}=Createjob.parse(req.body);
    const job=await prisma.job.create({
        data:{
            userId:req.user.id,
            title:title,
            company:company,
            status:status,
            appliedDate:appliedDate
            }
        })
        res.json(job)
})
app.listen(3001)