import './App.css'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Signup from './components/Signup/Signup';
import Users from './components/Users/Users';
import { useState } from 'react';

function App() {
  const [users, setUsers] = useState([
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Jane Doe",
      email: "janedoe123@gmail.com"
    },
    {
      id: crypto.randomUUID(),
      name: "Alice Walter",
      email: "walteralice456@yahoo.com"
    },
  ])
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/signup' element={<Signup setUsers={setUsers} />} />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/users' element={<Users users={users} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
