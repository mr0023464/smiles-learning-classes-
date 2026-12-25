"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (username.trim() === "" || password.trim() === "") {
            alert("Please enter username and password.");
            return;
        }

        // Login ke baad Student Home open hoga
        router.push("/student-home");
    };

    return ( <
        main className = "min-h-screen bg-pink-50 flex items-center justify-center px-6 py-16" >
        <
        div className = "w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border border-pink-100" >
        <
        div className = "flex justify-center" >
        <
        div className = "w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-300 to-rose-400 flex items-center justify-center shadow-lg" >
        <
        span className = "text-white text-2xl font-bold" > S < /span> <
        /div> <
        /div>

        <
        h1 className = "text-3xl font-bold text-gray-800 text-center mt-5" >
        Student Login <
        /h1>

        <
        p className = "text-gray-500 text-center mt-2" >
        Welcome to Smile & apos; s Learning Classes <
        /p>

        <
        form onSubmit = { handleLogin }
        className = "mt-8" >
        <
        div >
        <
        label className = "block text-sm font-semibold text-gray-700 mb-2" >
        Username <
        /label> <
        input type = "text"
        value = { username }
        onChange = {
            (e) => setUsername(e.target.value) }
        placeholder = "Enter your username"
        className = "w-full px-4 py-3.5 rounded-xl border border-pink-200 outline-none focus:ring-2 focus:ring-pink-300" /
        >
        <
        /div>

        <
        div className = "mt-5" >
        <
        label className = "block text-sm font-semibold text-gray-700 mb-2" >
        Password <
        /label> <
        input type = "password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        placeholder = "Enter your password"
        className = "w-full px-4 py-3.5 rounded-xl border border-pink-200 outline-none focus:ring-2 focus:ring-pink-300" /
        >
        <
        /div>

        <
        button type = "submit"
        className = "w-full mt-7 py-3.5 rounded-xl bg-gradient-to-r from-pink-300 to-rose-400 text-white font-bold shadow-md hover:shadow-lg hover:scale-[1.02] transition" >
        Login→ <
        /button> <
        /form>

        <
        p className = "text-center text-sm text-gray-500 mt-6" >
        Are you not registered ?
        <
        a href = "/register"
        className = "text-pink-500 font-bold ml-1" >
        Register Now <
        /a> <
        /p> <
        /div> <
        /main>
    );
}