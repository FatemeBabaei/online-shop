import React from 'react'
import styles from "./ProductsDetails.module.scss"

export default function Counter({ count, setCount, stock}) {

    const handleChangeCount = (x) => {
        if(count + x > stock) {
            alert("Sorry, out of stock")
            return;
        }

        setCount(n => n + x)
    }
    return (
        <div className={styles.containerCount}>
            <button onClick={() => handleChangeCount(1)}>+</button>    
            <div>{count}</div> 
            <button onClick={() => handleChangeCount(-1)}>-</button>               
        </div>
    )
}
