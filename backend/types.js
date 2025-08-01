const z=require('zod')
const CreateUser=z.object({
    email:z.string(),
    password:z.string().max(20).min(5),
    name:z.string()
})
const SigninUser=z.object({
    email:z.string(),
    password:z.string().max(20).min(5),
})
const Createjob=z.object({
    title:z.string().min(1).max(100),
   
    company:z.string().min(1).max(100),
    status:z.string().default("Applied"),
    appliedDate:z.coerce.date().optional().default(new Date()),

})
module.exports={
    CreateUser,SigninUser,Createjob
}