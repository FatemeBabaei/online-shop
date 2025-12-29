import React from 'react';
import styles from "./HomePage.module.scss";
import SearchBox from './SearchBox';

export default function HomePage() {
  return (
    <div>
        <SearchBox />
        <SliderBaner />
        <ItemsCategory />
    </div>
  )
}
