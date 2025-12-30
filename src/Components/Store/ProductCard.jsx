import React from 'react';
import styles from "./ProductCard.module.scss";

export default function ProductCard({ data }) {
    return (
        <div className={styles.card}>
            <img className={styles.ImageCard} src={data.img} alt={data.name} />
            <h3 className={styles.productName}>{data.name}</h3>
            <p className={styles.productPrice}>{data.price.toLocaleString()}</p>
        </div>
  )
}
