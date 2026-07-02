"use client"

// import { useSession } from "next-auth/react";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState } from "react";
import { useEffect } from "react";

import { fetchuser, updateProfile } from "@/actions/serveractions"

const Dashboard = () => {
const { data: session, status, update } = useSession();

  const [form, setform] = useState({
    name: "",
    email: "",
    username: "",
    profilepicture: "",
    cover: "",
    razorpayid: "",
    razorpaysecret: "",
  });
 useEffect(() => {
  if (status === "authenticated") {
    getdata();
  }
}, [status]);


  const handleChange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 const getdata = async () => {
    const u = await fetchuser(session.user.username);
    console.log(u);
    setform({
  name: u?.name || "",
  email: u?.email || "",
  username: u?.username || "",
  profilepicture: u?.profilepicture || "",
  cover: u?.cover || "",
  razorpayid: u?.razorpayid || "",
  razorpaysecret: u?.razorpaysecret || "",
});
}

  const handleSubmit = async (e) => {
    update()
    let a = await updateProfile(e, session.user.username)
    alert("profile updated ")
  }



  return (
    <div className="max-w-3xl mx-auto bg-slate-900/60 backdrop-blur-md border border-slate-700 rounded-2xl p-8 shadow-xl">

      <h2 className="text-3xl font-bold text-white mb-2">
        Creator Profile
      </h2>

      <p className="text-slate-400 mb-6">
        Manage your GetMeAVape profile and payment settings.
      </p>

      <div className="h-px bg-slate-700 mb-6"></div>

      <form className="flex flex-col gap-5" action={handleSubmit}>

        <div>
          <label className="block text-slate-300 mb-2">
            Name
          </label>
          <input
            value={form.name}
            type="text"
            name="name"
            placeholder="Enter your name"
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2">
            Email
          </label>
          <input
            value={form.email}
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2">
            Username
          </label>
          <input
            type="text"
            value={form.username}
            placeholder="your-username"
            name="username"
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2">
            Profile Picture URL
          </label>
          <input
            value={form.profilepicture}
            type="text"
            name="profilepicture"
            placeholder="https://..."
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div> 
          <label className="block text-slate-300 mb-2">
            Cover Picture URL
          </label>
          <input
            value={form.cover}
            type="text"
            name="cover"
            placeholder="https://..."
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2">
            Razorpay ID
          </label>
          <input
            value={form.razorpayid ? form.razorpayid : ""}
            name="razorpayid"
            type="text"
            placeholder="rzp_live_xxxxxxxxx"
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-2">
            Razorpay Secret
          </label>
          <input
            value={form.razorpaysecret ? form.razorpaysecret : ""}
            type="password"
            name="razorpaysecret"
            placeholder="••••••••••••••••"
            onChange={handleChange}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-slate-500"
          />
        </div>

        <button
          type="submit"
          className="mt-3 bg-slate-800 border border-slate-600 text-white font-semibold py-3 rounded-xl hover:bg-slate-700 hover:scale-[1.02] transition-all duration-300"
        >
          Save Changes
        </button>

      </form>
    </div>
  );
};

export default Dashboard;