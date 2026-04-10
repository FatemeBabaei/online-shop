import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from "./ProductsDetails.module.scss"
import Counter from './Counter';

export default function ProductsDetails({ data }) {

    const [count, setCount] = useState(0)
    const { category, id } = useParams();
    const navigate = useNavigate();

    const categoryProducts = data.filter(p => p.category === category);
    const product = categoryProducts.find((p) => p.id === parseInt(id));

    if (!product) {
        return alert("Not Found");
    }

    const hadleBackToList = () => {
        navigate(`/${category}`);
    }

    return (
        <div className={styles.ProductDetails}>
            <button className={styles.backBtn} onClick={hadleBackToList}>↩</button>
            <img className={styles.image} src={product.img} alt={product.name} />
            <h3 className={styles.title}>{product.name}</h3>
            <div className={styles.row}>
            <p className={styles.details}>{product.details}</p>
            <span className={styles.Box}>
                <p>{product.price}</p>
                <p>stock: {product.stock}</p>
                {count === 0 
                    ? (<button className={styles.addBtn} onClick={() => setCount(n => n + 1)}>Add to Cart</button>)
                    : (<Counter count={count} setCount={setCount} stock={product.stock} />)
                }
            </span>
            </div>
        </div>
    )
}
