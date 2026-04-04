import React, { useContext, useState } from 'react';
import styles from "./Login.module.scss";
import { useNavigate } from 'react-router-dom';
import { MyContextAuthentication } from '../Provider/AuthenticationProvider';

export default function Login() {

    const { handleLogin } = useContext(MyContextAuthentication)
    const [phone, setPhone] = useState("")
    const navigate = useNavigate()

    const handleCheckUser = () => {
        if(phone.length === 0) {
            alert("لطفا شماره تلفن را وارد نمایید")
            return;
        }

        const Regex = /^09\d{9}$/;
        if (!Regex.test(phone)) {
          alert("شماره معتبر نیست!");
          return;
        }

        const result = handleLogin(phone)
        if (result) {
            navigate("/")
        }    
    }

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <input className={styles.phoneBox} type="text" onChange={(e) => setPhone(e.target.value)} value={phone} placeholder='phone Number' />
                <button className={styles.Btn} onClick={handleCheckUser}>login</button>
                <p>Have an account?</p>
                <button className={styles.Btn} onClick={() => navigate("/signin")}>SignIn</button>
            </div>
        </div>
    )
}
