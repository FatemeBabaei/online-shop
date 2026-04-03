import './App.scss';
import HomePage from './Components/Home/HomePage';
import DATA from "../src/Components/Data/products.json";
import ProductsList from './Components/Store/ProductsList';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductsDetails from './Components/Store/ProductsDetails';
import Navigation from './Components/Navigation/Navigation';
import Login from './Components/Authentication/Login';
import { useEffect, useState } from 'react';
import SignIn from './Components/Authentication/SignIn';

function App() {

  const localDataUser = localStorage.getItem("dataUsers")
  const savedDataUser = localDataUser ? JSON.parse(localDataUser) : [{name: "Fateme", phone: "0912"}]
  const [users, setUsers] = useState(savedDataUser)

  const localMode = localStorage.getItem("userMode")
  const savedUserMode = localMode ? JSON.parse(localMode) : false
  const [userMode, setUserMode] = useState(savedUserMode)

  useEffect(() => {
    localStorage.setItem("dataUsers", JSON.stringify(users))
    localStorage.setItem("userMode", JSON.stringify(userMode))
    console.log(users);
  }, [users, userMode])

  const handleLogin = (phone) => {
    const findUser = users.find(item => item.phone === phone)
    if(findUser) {
      setUserMode(true)
      return true
    }
    else {
      alert("کاربری وجود ندارد لطفا ثبت نام کنید")
      return false
    }
  }

  const handleSignIn = (newUser) => {
    const checked = users.some(item => item.phone === newUser.phone)

    if (checked) {
      alert("این شماره قبلا ثبت شده");
      return;
    }
    else {
      setUsers([...users, newUser])
      setUserMode(true)
      return true
    }
  }

  const handleLogout = () => {
    setUserMode(false)
  }

  return (
    <BrowserRouter>
        <Navigation user={userMode} cliclLogout={handleLogout} />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path="/:category" element={<ProductsList data={DATA} />} />
        <Route path="/:category/:id" element={<ProductsDetails data={DATA} />} />
        <Route path="/login" element={<Login checkUser={handleLogin} />} />
        <Route path="/signin" element={<SignIn AddUsers={handleSignIn} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
