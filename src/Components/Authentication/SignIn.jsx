import React, { useContext, useState } from 'react'
import styles from "./SignIn.module.scss"
import { useNavigate } from 'react-router-dom'
import { MyContextAuthentication } from '../Provider/AuthenticationProvider'

export default function SignIn() {

    const { handleSignIn } = useContext(MyContextAuthentication)
    const [dataUsers, setDataUsers] = useState({name: "", phone: ""})
    const navigate = useNavigate()

    const handleAddUsers = (e) => {
        e.preventDefault()
        if(dataUsers.name.length === 0 || dataUsers.phone.length === 0) {
            alert("لطفا نام و شماره تلفن را وارد نمایید")
            return;
        }

        const Regex = /^09\d{9}$/;
        if (!Regex.test(dataUsers.phone)) {
          alert("شماره معتبر نیست!");
          return;
        }

        const result = handleSignIn(dataUsers)
        setDataUsers({name: "", phone: ""})
        if (result) {
            navigate("/")
        }
    }   

    return (
        <form onSubmit={handleAddUsers} className={styles.container}>
            <div className={styles.card}>
                <div>
                    <input className={styles.phoneBox} type="text" onChange={(e) => setDataUsers({...dataUsers, phone:e.target.value})} value={dataUsers.phone} placeholder='Phone Number' />
                </div>
                <div>
                    <input className={styles.phoneBox} type="text" onChange={(e) => setDataUsers({...dataUsers, name:e.target.value})} value={dataUsers.name} placeholder='Name'/>
                </div>
                <button type='submit' className={styles.Btn}>SignIn</button>
            </div>
        </form>
    )
}