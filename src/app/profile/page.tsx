"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<any>("");
  const router = useRouter();

  const setLogout = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("/api/users/logout");
      setIsLoading(false);
      if (response.data.success) {
        toast.success("Logout Successful");
        router.push("/login");
      }
    } catch (error: any) {
      console.error("Couldn't logout", error.message);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    async function fetchUserProfile() {
      const data = await axios.get("/api/users/fetchProfile");
      //console.log(data.data.data);
      setUser(data.data.data);
    }
    fetchUserProfile();
  }, []);

  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <h1 className="text-3xl font-semibold text-black capitalize">
        Welcome{" "}
        <span className="text-4xl text-blue-500 font-bold capitalize">
          {user.username}
        </span>
      </h1>
      <button
        disabled={isLoading}
        onClick={setLogout}
        className="bg-teal-400 p-2 rounded mt-4 cursor-pointer disabled:cursor-not-allowed"
      >
        {isLoading ? "Please wait.." : " Logout"}
      </button>
    </div>
  );
}
