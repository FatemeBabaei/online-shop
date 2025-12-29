import React, { useEffect, useState } from 'react';
import styles from "./SliderBaner.module.scss";

export default function SliderBaner() {
    
    const [current, setCurrent] = useState(0);

    useEffect(() => {
      const slider = setInterval(() => {
        setCurrent(num => (num + 1) % banerImage.length)
      }, 2000)
        return () => clearInterval(slider)
    }, []);

    const banerImage = [
        "https://afraa.shop/wp-content/uploads/2025/12/DHPBC-ACC-SERIES-BANNER-CAROSEL-gif.gif",
        "https://dkstatics-public.digikala.com/digikala-admin-landing/4214486fe0821220d8d246cd59d90fee8051cbb8_1747056011.jpg?x-oss-process=image/format,webp",
        "https://dkstatics-public.digikala.com/digikala-admin-landing/a35962cfed735b8e1a36a29bef6f0682570cb96e_1746623486.jpg?x-oss-process=image/format,webp",
        "https://dkstatics-public.digikala.com/digikala-admin-landing/e8a861ca4ab72600d5d3d00e579593fbea2752dd_1746617796.jpg?x-oss-process=image/format,webp",
    ]

    return (
    <div className={styles.slider}>
      <img src={banerImage[current]} alt='sliderBaner' className={styles.SliderBaner} />
    </div>
  )
}