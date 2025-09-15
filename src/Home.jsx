import React, { useEffect, useState } from 'react'
import Create from './Create'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios';


const Home = () => {
    const [todos,settodos] = useState([])

const handleDelete = (id) => {
  axios.delete(`http://localhost:5000/delete/${id}`)
  .then(res => console.log(res.data))
  .catch(err => console.log(err));

};

  
   useEffect(() => {
    axios
      .get("http://localhost:5000/get")
      .then((result) => {
        settodos(result.data);
      })
      .catch((err) => console.log(err));
  }, []);



  

return (
    <div className="flex flex-col items-center min-h-screen bg-blue-50 p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Todo List</h2>

      {/* Create new todo */}
      <div className="w-full max-w-md bg-white shadow-md rounded-lg p-4 mb-6">
        <Create />
      </div>

      {/* List of todos */}
 <div className="w-full max-w-md bg-white shadow-md rounded-lg p-4">
  {todos.length === 0 ? (
    <div className="text-center text-gray-500">No Record</div>
  ) : (
    <ul className="space-y-2">
      {todos.map((todo, index) => (
        <li
          key={index}
          className="bg-black text-white flex items-center justify-between rounded p-2"
        >
          <div className="flex items-center space-x-2">
          
            <span className="font-medium">{todo.task}</span>
          </div>

          {/* Delete Button */}
          <button onClick={()=>handleDelete(todo._id)} className="text-white hover:text-red-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M6 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z"
                clipRule="evenodd"
              />
              <path d="M4 3a1 1 0 011-1h10a1 1 0 011 1v1H4V3zm2 3h8v10a2 2 0 01-2 2H8a2 2 0 01-2-2V6z" />
            </svg>
          </button>
        </li>
      ))}
    </ul>
  )}
</div>


    </div>
  );
};

export default Home
