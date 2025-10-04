import React, { useState } from "react";
import {useNavigate} from 'react-router-dom';
import { login } from "../authService";

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav=useNavigate();
  const submit=async(e)=>{
    e.preventDefault();
    try {
      const {token,user}=await login(email,password);
      localStorage.setItem('token',token);
      localStorage.setItem('user',JSON.stringify(user));
      nav('/boards');
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed');
    };
  };

  return(
    <div className="max-w-md mx-auto mt-8">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded"/>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="password" className="w-full p-2 border rounded"/>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
      </form>
    </div>
  )
}