import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from "./ProductsDetails.module.scss"

export default function ProductsDetails({ data }) {

    const { category, id } = useParams();
    const navigate = useNavigate();
    const [count, setCount] = useState(0)

    const categoryProducts = data.filter(p => p.category === category);
    const product = categoryProducts.find((p) => p.id === parseInt(id));

    if (!product) {
        return alert("Not Found");
    }

    const hadleBackToList = () => {
        navigate(`/${category}`);
    }

    const handleChangeCount = (x) => {
        if(count + x > product.stock) {
            alert("Sorry, out of stock")
            return;
        }

        setCount(n => n + x)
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
                    ? (<button className={styles.addBtn} onClick={() => handleChangeCount(+1)}>Add to Cart</button>)
                    : (<div className={styles.containerCount}>
                            <button onClick={() => handleChangeCount(1)}>+</button>    
                            <div>{count}</div> 
                            <button onClick={() => handleChangeCount(-1)}>-</button>               
                      </div>)
                }
            </span>
            </div>
        </div>
    )
}
