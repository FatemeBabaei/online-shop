import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from "./ProductsDetails.module.scss"

export default function ProductsDetails({ data }) {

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
            <img className={styles.image} src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>موجودی : {product.stock}</p>
            <h3 className={styles.text}>معرفی :</h3>
            <p className={styles.details}>{product.details}</p>
            <button className={styles.addBtn}>Add to Cart</button>
            <button className={styles.addBtn} onClick={hadleBackToList}>back to List</button>
        </div>
    )
}
