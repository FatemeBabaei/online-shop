import React from 'react';
import ProductCard from "./ProductCard";
import styles from "./ProductsList.module.scss";
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductsList({ data }) {

    const { category } = useParams();
    const navigate = useNavigate();
    
    const filterProducts = category 
        ? data.filter(product => product.category === category)
        : data

    const handleSelectDetails = (id) => {
        if (category) {
            navigate(`/${category}/${id}`)
        } else {
            navigate(`/product/${id}`)
        }
    }
    
    return (
        <div className={styles.ProductsList}>
            {filterProducts.map(item => (
                <div onClick={() => handleSelectDetails(item.id)} key={item.id}>
                    <ProductCard data={item} />
                </div>
            ))}
        </div>
    )
}