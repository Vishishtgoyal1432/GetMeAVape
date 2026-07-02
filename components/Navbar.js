"use client"
import React from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from "next-auth/react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const notify = () => toast("Loged in !");
  const { data: session } = useSession();
  return (

    <nav className=' flex justify-around bg-[#020817] text-white h-15 items-center'>

      <div className="logo font-bold  text-xl">GetMeAVape</div>

      <ul className='flex gap-4 justify-between font-bold   '>
        <Link href="/"><li className='transform transition-transform duration-300 hover:scale-115 hover:text-pink-600 rounded-2xl p-1 '  >
          Home</li></Link>
        <Link href="/about"><li className='transform transition-transform duration-300 hover:scale-115 hover:text-pink-600 rounded-2xl p-1 '  >
          About</li></Link>

      </ul>

      <div className="btn flex gap-5">

        {/* GitHub */}
        <a
          href="https://github.com/Vishishtgoyal1432"
          target="_blank"
          rel="noreferrer"
          className="text-purple-400 hover:text-purple-300 hover:scale-110 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.15c-3.2.69-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a10.9 10.9 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.43-2.71 5.41-5.29 5.69.42.36.79 1.08.79 2.18v3.23c0 .3.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
          </svg>
        </a>
        {session ? (
          <div className=" relative flex items-center gap-3">

            <button onClick={() => setOpen(!open)} onBlur={() => setTimeout(() => setOpen(false), 300)} id="dropdownDividerButton" className=" w-fit text-fg-brand bg-neutral-primary border border-brand hover:bg-brand hover:scale-105 transform transform-transit font-medium leading-5 rounded-base text-lg px-3 py-1 focus:outline-none" type="button">
              <span className='flex'> Welcome {session.user.username} <svg className="w-4 h-4 ms-1.5 -me-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
              </span>
            </button>

            {/* <!-- Dropdown menu --> */}
            {open && (
              <div id="dropdownDivider" className=" absolute rounded-2xl right-0 top-full mt-2 z-10 bg-slate-700 border border-default-medium rounded-base divide-y divide-default-medium shadow-lg w-44">
                <ul className="p-2 text-sm text-body cursor-pointer font-medium" aria-labelledby="dropdownDividerButton">
                  <li>
                    <Link href="/dashboard" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Dashboard</Link>
                  </li>

                </ul>
                <ul className="p-2 text-sm text-body cursor-pointer font-medium" aria-labelledby="dropdownDividerButton">
                  <li>
                    <Link href={session.user.username} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Your Page</Link>
                  </li>

                </ul>
                <div className="p-2 text-sm text-body cursor-pointer font-medium">
                  <a onClick={() => { signOut({ callbackUrl: "/login" }) }} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign Out</a>
                </div>
              </div>
            )}



          </div>
        ) : (
          <Link href='/login'>
            <button className=' w-fit text-fg-brand bg-neutral-primary border border-brand hover:bg-brand hover:scale-105 transform transform-transit font-medium leading-5 rounded-base text-lg px-3 py-1 focus:outline-none'>Login</button>
          </Link>
        )}

      </div>
    </nav>
  )
}

export default Navbar
