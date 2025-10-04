import API from "./api";


export const login=async (email,password)=>{
const res=await API.post('/auth/login',{email,password});
return res.data;
};

export const register=async (name,email,password,inviteToken)=>{
  const res=await API.post('/autg/register',{name,email,password,inviteToken});
  return res.data();
}