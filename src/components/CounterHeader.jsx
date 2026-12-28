import React from 'react'

function CounterHeader({titleHead}) {
    console.log(titleHead);
    
  return (
    <>
    <h2 className='text-center my-5 text-primary'>{titleHead}</h2>
    </>
  )
}

export default CounterHeader