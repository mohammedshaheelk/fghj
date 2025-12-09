const express = require('express');
const bcrypt = require('bcrypt');
const cookieparser =  require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieparser());

app.post('/dashbord-login', async (req,res)=>{
    try{
        const {username,pasword}=req.body;

        if (!username || !pasword){
            return res.status(400).json({
                success:false,
                error:"username and password required"
                
            })

        }

        const hashedpass = await bcrypt.hash(pasword,12);
        console.log("Hashed Pasword:",hashedpass);

        res.cookie('dashbord-admin',username , {
      httpOnly: true,
      secure: true,
      maxAge: 1800000, 
      sameSite: "strict"

        })
        res.json({
            success:true,
            message:"auth is completed",
            username:username
        })

    }catch(error){
        res.status(500).json({
            success:false,
            error:"server error"
        })
    }
});
app.listen(3000,()=>{
    console.log("server is runing successfully on port 3000");
})