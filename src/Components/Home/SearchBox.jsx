import React, { useState } from 'react';
import styles from "./SearchBox.module.scss";

export default function SearchBox() {

  const [searchText, setSearchText] = useState("")

  return (
    <div className={styles.searchBoxWrapper}>
        <input
            className={styles.searchBox}
            onChange={(e) => setSearchText(e.target.value)}
            value={searchText}
            type='text' 
            placeholder='Search...' />
    </div>
  )
}
