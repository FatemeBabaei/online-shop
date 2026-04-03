import React, { useState } from 'react';
import styles from "./Login.module.scss";
import { useNavigate } from 'react-router-dom';

export default function Login({ checkUser }) {

    const [phone, setPhone] = useState("")
    const navigate = useNavigate()

    const handleCheckUser = () => {
        const result = checkUser(phone)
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
