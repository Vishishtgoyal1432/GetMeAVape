"use client"
import React, { useEffect } from 'react'
import Script from 'next/script'
import { useState } from 'react'
// import Razorpay from 'razorpay'
import { useSession } from "next-auth/react";
import { fetchuser, fetchpaymnet, initiate } from "@/actions/serveractions"
// import connectDB from "@/db/connectDB"

const PaymentPage = ({ username }) => {
  const { data: session } = useSession();
// const [creator, setCreator] = useState(null);
  const pay = async (amount) => {
    // await connectDB()

    // get order id 
    console.log("PAY STARTED")
    console.log("SESSION =", session)
    console.log("session.user.name =", session?.user?.name)
    let a = await initiate(amount, username, paymentform)
    console.log("a =", a)
    let order_id = a.id
    console.log("Order response:", a);
    var options = {
      "key":  currentUser?.razorpayid,
      "amount": amount,
      "currency": "INR",
      "name": "GetMeAVape",
      "description": "test transation ",
      "image": "https://example.com/your_logo",
      "order_id": a.id,
      "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      "prefill": {
        "name": "Gaurav Kumar",
        "email": "gaurav.kumar@example.com",
        "contact": "+919876543210"
      },
      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    };
    console.log("Options:", options);



    var rzp1 = new Razorpay(options);

    rzp1.open();
    console.log("pay is eexicuted ", options)
  }




  const [paymentform, setPaymentForm] = useState({
    name: "",
    message: "",
    amount: ""
  })
  const handleChange = (e) => {
    setPaymentForm({
      ...paymentform,
      [e.target.name]: e.target.value
    })
  }
  const [currentUser, setcurrentUser] = useState({})
  const [payment, setpayment] = useState([])
  useEffect(() => {
    getData()

  }, [])


  const getData = async () => {
    console.log("Username prop:", username);
    let u = await fetchuser(username) 
    console.log("the u in payment page is - ", u)
    setcurrentUser(u)
    // console.log("the surrent user is = " , currentUser)
    let dbpayments = await fetchpaymnet(username)
    setpayment(dbpayments)
    console.log("the db payments are = ", dbpayments)
    console.log("Payments length:", dbpayments.length);
    //  console.log("the fetched current user is = "  , currentUser)
  }


  return (
    <>

      <Script src="https://checkout.razorpay.com/v1/checkout.js" />




      <div className="cover relative ">
        <img src="/cover.png" alt="" className=' h-[50vh] w-full object-cover' />
        <div className='absolute bottom-[-50] flex  justify-center w-full  '>
          <img src="/pfp.png" alt="" className='h-30 w-30 border-2' />
        </div>
      </div>
      <div className='flex flex-col items-center justify-center mt-15 ' >
        <span className='text-xl font-black'> @{username}</span>
        <div>
          <span className='text-sm '> 1,046 members . 4 posts . $936.8/month</span>
        </div>

        <div className="payment flex  w-[80%] gap-4 mb-10 mt-10 justify-around">
          <div className="supporters rounded-2xl text-center bg-slate-900 w-[50%] p-5">
            <h2 className='text-xl font-bold pb-5'>Supportors</h2>
            <div className="bg-slate-400 h-1 opacity-20 mb-2"></div>

            <ul className='text-lg flex flex-col gap-3'>
              {payment
              .filter((item) => item.status) 
              .map((item) => (
                <li key={item._id} className="flex items-center gap-2">
                  <img src="/avatar.gif" className="w-10 h-10" alt="" />

                  <span>
                    <b>{item.name}</b> donated <b>₹{item.amount / 100}</b> with message
                    "{item.message}"
                  </span>
                </li>
              ))}




            </ul>
          </div>
          <div className="makepayment rounded-2xl text-center bg-slate-900 blue-400 w-[50%] p-5">
            <h2 className='text-xl font-bold pb-5'>Make a payment </h2>
            <div className="bg-slate-400 h-1 opacity-20 mb-2"></div>
            <div className="bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-xl p-6">

              <h2 className="text-white text-xl font-semibold mb-2">
                Support {currentUser.name}
              </h2>

              <p className="text-slate-400 text-sm mb-5">
                Buy me a vape and leave a message 💨
              </p>

              <div className="bg-slate-400/20 h-px mb-5"></div>

              <div className="flex flex-col gap-4">

                <input
                  type="number"
                  name="amount"
                  value={paymentform.amount}
                  onChange={handleChange}
                  placeholder="Enter Amount"
                  className="bg-slate-800 border border-slate-700 rounded-lg w-full px-4 py-3 text-center text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500 transition-all"
                />

                <input
                  type="text"
                  name="name"
                  value={paymentform.name}
                  onChange={handleChange}
                  placeholder="Enter Name"
                  className="bg-slate-800 border border-slate-700 rounded-lg w-full px-4 py-3 text-center text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500 transition-all"
                />

                <textarea
                  rows="4"
                  name="message"
                  value={paymentform.message}
                  onChange={handleChange}
                  placeholder="Leave a message..."
                  className="bg-slate-800 border border-slate-700 rounded-lg w-full px-4 py-3 text-white placeholder:text-slate-500 resize-none focus:outline-none focus:border-slate-500 transition-all"
                />

                <button
                  onClick={() => pay(Number.parseInt(paymentform.amount) * 100)}
                  disabled={
                    paymentform.name?.length < 3 ||
                    paymentform.message?.length < 4 ||
                    paymentform.amount?.length < 1
                  }
                  className="bg-slate-800 border border-slate-700 rounded-lg py-3 text-lg font-semibold text-white hover:bg-slate-700 hover:scale-[1.02] transition-all duration-300 disabled:bg-slate-600"
                >
                  Pay 💳
                </button>

              </div>
            </div>
          </div>
        </div>

      </div>


    </>
  )
}

export default PaymentPage