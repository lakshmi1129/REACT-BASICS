import React, { useEffect, useState } from 'react'

function Todos() {

    const [allTodos,setAllTodos] = useState([])
    console.log(allTodos);
    
    // side effect: api call:https://jsonplaceholder.typicode.com/todos when page loads in DOM

    useEffect(()=>{
        getTodos()
    },[])

    const getTodos =async ()=>{
        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        const serverResponse = await response.json()
        console.log(serverResponse);
        setAllTodos(serverResponse)
        
    }


  return (
    <div className='container my-5'>
        <h1 className='text-center'>All Todos</h1>
        <ol>
            {
                
                allTodos?.map(todo=>(
                    <li key={todo?.id}>{todo?.title}</li>
                ))
            
            }
        </ol>
    </div>
  )
}

export default Todos