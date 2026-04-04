import React, { useContext } from 'react'
import styles from "./Navigation.module.scss"
import { Link } from 'react-router-dom'
import { MyContextAuthentication } from '../Provider/AuthenticationProvider'

export default function Navigation() {
  
  const { userMode, handleLogout } = useContext(MyContextAuthentication)
  const handleClickLogout = () => {
    handleLogout()
  }

  return (
    <div className={styles.navbar}>
        <span>
            {userMode ? <button className={styles.linkNav} onClick={handleClickLogout}>Logot</button> : <Link className={styles.linkNav} to="/login">login</Link>}
            <Link className={styles.linkNav} to="/cart">Cart</Link>
        </span>
        <span>
            <Link className={styles.linkNav} to="/">Home</Link>
        </span>
    </div>
  )
}
