import React, { useRef, useState } from 'react'

function Login() {

    const [userName,setUserName] = useState("")
    const messageRef = useRef()
   
    const handleSend = (e)=>{
        e.preventDefault()
        console.log(userName);
        console.log(messageRef.current.value);
       
    }

    const resetLogin =(e)=>{
        e.preventDefault()
        setUserName("")
        messageRef.current.value =""
    }

  return (
    <div className='my-5 container'>
        <h1>Login Form</h1>
        <form  className="border my-3 p-5 w-50 bg-secondary">
            <div className='mb-3'>
                <input value={userName} onChange={e=>setUserName(e.target.value)} type="text" placeholder='Username' className='form-control' />
            </div>
            <div className='mb-3'>
                <input ref={messageRef} type="text" placeholder='Message' className='form-control' />
            </div>
            <div className='mb-3 bg-secondary'>
                <button type='button' onClick={handleSend} className='btn btn-success'>Send</button>
                <button type='button' onClick={resetLogin} className='btn btn-warning ms-5'>Cancel</button>
            </div>
        </form>
        <h1>Username:{userName}</h1>
        <p>Message:{messageRef?.current?.value}</p>
    </div>
  )
}

export default Login