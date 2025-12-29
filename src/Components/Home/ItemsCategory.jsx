import React from 'react';
import styles from "./ItemsCategory.module.scss";

export default function ItemsCategory() {

    const categories = [
        {id: 1, title: "Mobile", img: "https://dkstatics-public.digikala.com/digikala-products/61982d0e6fb293b7bd3f153c62eadd8f010d8c15_1763462242.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90" },
        {id: 2, title: "Laptop", img: "https://dkstatics-public.digikala.com/digikala-products/9ad0bcd5ee0ac912e379cdd1e0e447f1979ed790_1713791911.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90" },
        {id: 3, title: "Tablet", img: "https://dkstatics-public.digikala.com/digikala-products/782669e8c41621e12932120d36c37600f48ea44c_1635839833.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90" },
        {id: 4, title: "AirBuds", img: "https://dkstatics-public.digikala.com/digikala-products/7bca6c6f09f24322d014f9b98290df75c77e7519_1759007608.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90" }
    ]

  return (
    <div className={styles.categoryContainer}>
        {categories.map(item => (
            <div key={item.id}>
                <button className={styles.categoryBtn}>
                    <img className={styles.categoryImg} src={item.img} alt={item.title} />
                    <span className={styles.categoryTitle}>{item.title}</span>
                </button>
            </div>
        ))}
    </div>
  )
}
