import React, { useState } from 'react'
import axios from 'axios'
import { Result } from 'postcss'

const Create = () => {

    const [task,settask] = useState()

    const handleAdd =()=>{
      axios.post('http://localhost:5000/add',{task:task})
      .then(Result=>console.log(Result))
      .catch(err=>console.log(err))
    }
return (
  <div className="flex items-center space-x-2">
    <input
      onChange={(e)=>{settask(e.target.value)}}
      type="text"
      placeholder="Enter todo"
      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition" onClick={handleAdd}>
      Add
    </button>
  </div>
);

}

export default Create
