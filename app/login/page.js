"use client"
import React from 'react'
import {
  FaGoogle,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaApple,
} from "react-icons/fa";
import NextAuth from "next-auth"
import { signIn, signOut } from "next-auth/react"
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useEffect } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FaXTwitter } from "react-icons/fa6";

const Login = () => {
  const router = useRouter();
  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === "authenticated") {
      toast.success(`Welcome ${session.user.name}!`);
      router.push("/dashboard");
    }
  }, [status, session]);

  return (
    <div className="text-white flex justify-center items-center h-[90vh]">
      <div className="w-full max-w-md p-8
                  bg-white/5
                  backdrop-blur-lg
                  border border-white/10
                  rounded-md
                  shadow-[0_8px_32px_0_rgba(31,38,135,0.2)]">

        <h1 className="text-3xl font-bold mb-2">
          Login
        </h1>

        <p className="text-slate-400 mb-8">
          Welcome back to GetMeAVape
        </p>

        <div className="space-y-3">

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 hover:scale-[1.02] transition-all">
            <FaGoogle className="text-xl text-red-400" />
            <span>Continue with Google</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-blue-500/10 hover:scale-[1.02] transition-all">
            <FaFacebookF className="text-xl text-blue-400" />
            <span>Continue with Facebook</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-sky-500/10 hover:scale-[1.02] transition-all">
            <FaLinkedinIn className="text-xl text-sky-400" />
            <span>Continue with LinkedIn</span>
          </button>

          <button onClick={() => { signIn("github") }} className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 hover:scale-[1.02] transition-all">
            <FaGithub className="text-xl" />
            <span>Continue with GitHub</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 hover:scale-[1.02] transition-all">
            <FaApple className="text-xl" />
            <span>Continue with Apple</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 hover:scale-[1.02] transition-all">
            <FaXTwitter className="text-xl" />
            <span>Continue with X</span>
          </button>

        </div>
        <div className="my-6 h-px bg-white/10"></div>

        <button
          className="w-full py-3 border border-white/10 bg-white/5 hover:bg-white/10 rounded-md transition-all"
        >
          Continue with Google
        </button>
      </div>
    </div>
  )
}

export default Login
