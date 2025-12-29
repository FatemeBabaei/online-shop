import React from 'react';
import styles from "./HomePage.module.scss";
import SearchBox from './SearchBox';
import SliderBaner from './SliderBaner';
import ItemsCategory from './ItemsCategory';

export default function HomePage() {
  return (
    <div>
        <SearchBox />
        <SliderBaner />
        <ItemsCategory />
    </div>
  )
}
