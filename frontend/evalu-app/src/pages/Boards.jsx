import React, { useEffect, useState } from 'react';
import API from '../api';
export default function Boards(){
  const [boards,setBoards]=useState([]);
  const [title,setTitle]=useState('');

  useEffect(()=>{fetchBoards();},[]);
  const fetchBoards=async()=>{
    const res=await API.get('/boards');
    setBoards(res.data);
  };
  const create=async ()=>{
    if(!title) return;
    const res=await API.post('/boards',{title});
    setBoards([res.data,...boards]);
    setTitle('');
  };
  return (
    <div className='p-4'>
      <div className='mb-4'>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='title' className='p-2 border rounded mr-2'/>
          <button onClick={create} className='px-3 py-2 bg-green-600 text-white rounded'>Create</button>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {boards.map(b=>(
          <div key={b._id} className='p-4 border rounded shadow'>
            <h3 className='font-semibold'>{b.title}</h3>
            <p className='text-sm'>{b.description}</p>
            <a className='text-blue-600' href={`/boards/${b._id}`}>Open</a>
          </div>
        ))}
      </div>
    </div>
  );
}


