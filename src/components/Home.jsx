import React from 'react'
import styles from '../style.module.css'

function Home() {
    const title = "React Fragment"
  return (
    <div>
            <h1 style={{textAlign:'center',fontSize:'70px',color:'red'}}>{title}</h1>
        <hr />
        <label className='m-5 fw-bolder text-primary' htmlFor="username">UserName</label>
        <input className={styles.userNameInput} type="text" id="username" />
    </div>
  )
}

export default Home