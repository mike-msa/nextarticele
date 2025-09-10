"use client";

import React, { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import axios from "axios";
import { DOMAIN } from "@/utils/constant";
import { ButtonSpinner } from "@/components/comments/ButtonSpinner";
const SignUpForm = () => {
  const router = useRouter();
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const formSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username == "") return toast.error("name is required");
    if (email == "") return toast.error("email is required");
    if (password == "") return toast.error("password is required");

    try {
      setLoading(true);
      await axios.post(`${DOMAIN}/api/users/register`, {
        email,
        password,
        username,
      });
      router.replace("/");
      setLoading(false);
      router.refresh();
    } catch (error: any) {
      toast.error(error?.response?.data.message);
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={formSubmitHandler} className="flex flex-col">
      <input
        className="mb-4 rounded border-gray-400 border p-2 text-xl"
        type="text"
        placeholder="enter ur name"
        value={username}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="mb-4 rounded border-gray-400 border p-2 text-xl"
        type="email"
        placeholder="enter ur email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="mb-4 rounded border-gray-400  border p-2 text-xl"
        type="password"
        placeholder="enter ur password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className="text-2xl text-white bg-blue-800 p-2 rounded-lg font-bold cursor-pointer"
        type="submit"
      >
        {loading ? <ButtonSpinner /> : "Sign Up"}
      </button>
    </form>
  );
};

export default SignUpForm;
