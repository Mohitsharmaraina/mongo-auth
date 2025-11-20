"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [user, setUser] = useState({ email: "", password: "" });
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const onLogin = async () => {
    try {
      setIsLoading(true);
      const result = await axios.post("/api/users/login", user);
      setIsLoading(false);
      const data = result.data;
      console.log(data);
      toast.success(" Successfuly Login");
      router.push("/profile");
    } catch (error: any) {
      console.error("Login failed", error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);
  return (
    <div className="flex flex-col justify-center items-center h-full w-full min-h-screen">
      <h1 className="text-3xl mb-4">Login</h1>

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
        onClick={onLogin}
      >
        {isLoading ? "Please wait.." : " Login"}
      </button>

      <p className="mt-4">
        Don't have an account yet?{" "}
        <Link className="text-blue-800 hover:underline" href={"/signup"}>
          SignUp here
        </Link>
      </p>
    </div>
  );
}
