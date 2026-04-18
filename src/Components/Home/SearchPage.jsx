import React, { useContext } from 'react'
import SearchBox from './SearchBox'
import ProductsList from '../Store/ProductsList'
import { MyContextSearch } from '../Provider/SearchProvider'

export default function SearchPage() {

    const { data } = useContext(MyContextSearch)

    return (
        <div>
            <SearchBox />
            <ProductsList data={data}  />
        </div>
    )
}
