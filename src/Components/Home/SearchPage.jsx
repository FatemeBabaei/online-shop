import React from 'react'
import SearchBox from './SearchBox'
import ProductsList from '../Store/ProductsList'

export default function SearchPage({ searchText, setSearchText, data }) {
    return (
        <div>
            <SearchBox searchText={searchText} setSearchText={setSearchText} />
            <ProductsList data={data} />
        </div>
    )
}
