import React, { createContext, useEffect, useState } from 'react';

export const MyContextAuthentication = createContext();

export default function AuthenticationProvider({ children }) {

    const localDataUser = localStorage.getItem("dataUsers")
    const savedDataUser = localDataUser ? JSON.parse(localDataUser) : [{name: "Fateme", phone: "09350000000"}]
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
        <MyContextAuthentication.Provider value={{ userMode, handleSignIn, handleLogin, handleLogout }}>
            {children}
        </MyContextAuthentication.Provider>
    )
}
