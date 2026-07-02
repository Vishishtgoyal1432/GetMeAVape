import React from 'react'

const Footer = () => {
  return (
    <div className= " fixed bottom-0 flex  bg-slate-900 w-full   rounded-full border-2 border-slate-600/50   justify-center item-center">
   
    <p className="text-slate-400 text-sm h-fit">
      © {new Date().getFullYear()} GetMeAVape. All rights reserved.
    </p>
  </div>
  )
}

export default Footer
