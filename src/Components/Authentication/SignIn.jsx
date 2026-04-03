import React, { useState } from 'react'
import styles from "./SignIn.module.scss"
import { useNavigate } from 'react-router-dom'

export default function SignIn({ AddUsers }) {

    const [dataUsers, setDataUsers] = useState({name: "", phone: ""})
    const navigate = useNavigate()

    const handleAddUsers = (e) => {
        e.preventDefault()
        const result = AddUsers(dataUsers)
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