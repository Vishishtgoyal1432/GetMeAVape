import NextAuth from 'next-auth'
import AppleProvider from 'next-auth/providers/apple'
import FacebookProvider from 'next-auth/providers/facebook'
import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from "next-auth/providers/github"; 

import mongoose from 'mongoose';
import User from "@/models/user" ; 
import Payment from "@/models/payment" ;
import connectDB from "@/db/connectDB" ;

export const  authoptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    AppleProvider({
      clientId: process.env.APPLE_ID,
      clientSecret: process.env.APPLE_SECRET
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET
    }),
    // Passwordless / email sign in
    // EmailProvider({
    //   server: process.env.MAIL_SERVER,
    //   from: 'NextAuth.js <no-reply@example.com>'
    // }),
    GitHubProvider({
    clientId: process.env.GITHUB_ID,
    clientSecret: process.env.GITHUB_SECRET
  })
  ],
  
callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
   if(account.provider=="github"){
    await connectDB()
    // connect to the data base 
    // const client = await mongoose.connect("mongodb://localhost:27017/getmeavape")
    // check if user already exist in db 
    console.log("Sign in callback running");
   
    const currentuser = await User.findOne({
  email: user.email
})
 console.log(currentuser);
    if(!currentuser){
      // crate new user 
      const newUser = new User({
        email : user.email ,
        username : user.email.split("@")[0],
      })  
      await newUser.save()
     console.log("new user creatd ")
    }
    return true ;
   }
  } ,

  async session({ session, token, user }) {
   const dbuser =await User.findOne({email :session.user.email})
   console.log(dbuser)
   session.user.username =dbuser.username
    console.log("username = ", session.user.username)
    return session
  }
}
})

export {authoptions as GET , authoptions as POST }