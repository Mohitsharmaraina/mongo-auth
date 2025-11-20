"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignupPage() {
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const router = useRouter();

  const onSignUp = async () => {
    try {
      setLoading(true);
      const result = await axios.post("/api/users/signup", user);
      setLoading(false);
      toast.success("Successfuly sign up");
      router.push("/login");
      //console.log(result.data);
    } catch (error: any) {
      console.error("user not created", error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);
  return (
    <div className="flex flex-col justify-center items-center h-full w-full min-h-screen">
      <h1 className="text-3xl mb-4">SignUp</h1>
      {/* username  */}
      <div className=" flex flex-col">
        <label htmlFor="username">Username</label>
        <input
          className="border rounded p-2 mb-2"
          id="username"
          type="text"
          value={user.username}
          placeholder="username"
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />
      </div>

      {/* email */}
      <div className=" flex flex-col">
        <label htmlFor="email">Email</label>
        <input
          className="border rounded p-2 mb-2"
          id="email"
          type="email"
          value={user.email}
          placeholder="email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
      </div>

      {/* password */}

      <div className=" flex flex-col">
        <label htmlFor="password">Password</label>
        <input
          className="border rounded p-2 mb-2"
          id="password"
          type="password"
          value={user.password}
          placeholder="password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
      </div>

      <button
        disabled={buttonDisabled}
        className="bg-teal-400 p-2 rounded mt-4 cursor-pointer disabled:cursor-not-allowed"
        onClick={onSignUp}
      >
        {loading ? "Please wait.." : " SignUp"}
      </button>

      <p className="mt-4">
        Already have an account?{" "}
        <Link className="text-blue-800 hover:underline" href={"/login"}>
          Login here
        </Link>
      </p>
    </div>
  );
}
