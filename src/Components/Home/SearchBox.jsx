import React, { useContext } from 'react';
import styles from "./SearchBox.module.scss";
import { useNavigate } from 'react-router-dom';
import { MyContextSearch } from '../Provider/SearchProvider';

export default function SearchBox() {

  const { searchText, setSearchText } = useContext(MyContextSearch)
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
