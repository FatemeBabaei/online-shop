import React, { useState } from 'react';
import styles from "./SearchBox.module.scss";
import { useNavigate } from 'react-router-dom';

export default function SearchBox({ searchText, setSearchText }) {
  
  const navigate = useNavigate()

  const handleSearch = () => {
    navigate("/search")  
  }

  return (
    <div className={styles.searchBoxWrapper}>
        <input
            className={styles.searchBox}
            onChange={(e) => setSearchText(e.target.value)}
            value={searchText}
            type='text' 
            placeholder='Search...' 
            onClick={handleSearch}            
        />
    </div>
  )
}
