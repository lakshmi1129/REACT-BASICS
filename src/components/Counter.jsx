import React, { useCallback, useMemo } from 'react'
import CounterHeader from './CounterHeader'
import { useState } from 'react'

function Counter() {
    // parent - counter
    // child - counterheader
    const title = "React Counter APP"
    // let count = 0

    // state
    let [count,setCount]= useState(0)
    let [userName,setUserName] = useState("")

   const doubleCount =useMemo(()=>{
    console.log("DoubleCount");
    return count*2
   },[count])

    const cubeOfCount =useCallback(()=>{
    console.log("Cube of count");
    return count**3
   },[count])



  return (
    <div style={{height:'100vh'}} className='d-flex justify-content-center align-items-center flex-column'>
        <CounterHeader titleHead={title}/>
        <h1 style={{fontSize:'100px'}}>{count}</h1>
        {
          count>0 ?
          <p className='text-success fw-bolder'>POSITIVE NUMBER</p>
          :
          <p className='text-danger fw-bolder'>NEGETIVE NUMBER</p>
        }
        <h3>Double the count: {doubleCount}</h3>
         <h3 className='my-2'>Cube the count: {cubeOfCount()}</h3>
        <input type="text" placeholder='Input Counter Initial value here!!' onChange={e=>setCount(e.target.value)} />
        <div className='d-flex my-5'>
          <button disabled={count==0} onClick={()=>setCount(+count-1)} className="btn btn-warning">DECREMENT</button>
          <button onClick={()=>setCount(0)}  className="btn btn-danger mx-5">RESET</button>
          <button onClick={()=>setCount(+count+1)} className="btn btn-success">Increment</button>
        </div>


        {/* <div>
          <input type="text" />
          <h4>{userName}</h4>
        </div> */}
    </div>
  )
}

export default Counter