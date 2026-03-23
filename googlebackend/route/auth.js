import express from 'express';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import dotenv from "dotenv"


dotenv.config();

const router= express.Router();

// in this the google startgey is used which open the google login page automatically due to passport midddleware that go to then gogle statgey function 
router.get("/google", (req,res,next)=>{
  console.log("Google route hit ✅");
  next();
}, passport.authenticate("google", { scope: ["profile","email"] }));

// callback router that google redirect to backend in this after login create a token
router.get("/google/callback", passport.authenticate("google", { session: false }),
      (req,res)=>
{
    const user = req.user;
      if (!req.user) {
      return res.send("User not authenticated ❌");
    }

              
    const token= jwt.sign(
        
        {id:user._id,email:user.email},
        process.env.JWT_SECRET,
        {expiresIn:'7d'}
    )
    res.send({
      message: "Login successful ✅",
      user: req.user,
      token: token
    });
  }
);

//         res.redirect(`${process.env.FRONTEND_URL}/success.html?token=${token}`);
// })
// 
export default router;