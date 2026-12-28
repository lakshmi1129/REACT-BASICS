import './App.css'
import About from './components/About'
import Counter from './components/Counter'
import Login from './components/Login'
import Todos from './components/Todos'
import Home from './components/Home'
import Contact from './components/Contact'
import { Routes,Route } from 'react-router-dom'

function App() {

  

  return (
    <>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/todos' element={<Todos/>}/>
      </Routes>
      

    </>
  )
}

export default App
