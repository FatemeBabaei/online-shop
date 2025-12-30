import React from 'react';
import ProductCard from "./ProductCard";
import styles from "./ProductsList.module.scss";
import { useParams } from 'react-router-dom';

export default function ProductsList({ data }) {

    const { category } = useParams();

    const filterProducts = data.filter(
        product => product.category === category
    )
    
    return (
        <div className={styles.ProductsList}>
            {filterProducts.map(item => (
                <ProductCard key={item.id} data={item} />
            ))}
        </div>
    )
} 
