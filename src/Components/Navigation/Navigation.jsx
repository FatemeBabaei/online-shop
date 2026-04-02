import React from 'react'
import styles from "./Navigation.module.scss"
import { Link } from 'react-router-dom'

export default function Navigation() {
  return (
    <div className={styles.navbar}>
        <span>
            <Link className={styles.linkNav} to="/login">login</Link>
            <Link className={styles.linkNav} to="/cart">Cart</Link>
        </span>
        <span>
            <Link className={styles.linkNav} to="/">Home</Link>
        </span>
    </div>
  )
}
