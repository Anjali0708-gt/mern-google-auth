import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import passport from "passport";
import model from "../model/googlemodel.js";
import dotenv from 'dotenv'

dotenv.config();
// configuration

passport.use(
              new GoogleStrategy(
                {
                  clientID: process.env.GOOGLE_CLIENT_ID,
                  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                  callbackURL:`http://localhost:5000/auth/google/callback`,
                },

                // this is function that store the info or res acc to parameter

                async (accessToken , resetToken, profile, done)=>
                {
                    console.log("PROFILE:",profile);
                    try
                    {
                    const exist = await model.findOne(
                        {Google_id: profile.id}
                    )
                    if(!exist)
                    {
                        const user= await model.create(
                            {
                                Google_id:profile.id,
                                name:profile.displayName,
                                email:profile.emails[0].value,
                                Avatar:profile.photos[0].value
                            }
                        );
                        return done(null,user)
                    }
                         return done(null,exist)
                    }
                     
                    catch(err)
                            {
                               return done(err,null)
                            }

                }
                
        
              )
);