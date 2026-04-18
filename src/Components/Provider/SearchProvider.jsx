import React, { createContext, useState } from 'react';
import DATA from "../Data/products.json";

export const MyContextSearch = createContext()

export default function SearchProvider({ children }) {
    
    const [searchText, setSearchText] = useState("")
    const ResultSearch =  searchText.length === 0
    ? []
    : DATA.filter(item => item.name.toLowerCase().includes(searchText.toLowerCase()));

    return (
        <MyContextSearch.Provider value={{searchText, setSearchText, data: ResultSearch}}>
            {children}
        </MyContextSearch.Provider>
    )
}
