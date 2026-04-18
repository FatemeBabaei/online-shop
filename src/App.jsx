import './App.scss';
import HomePage from './Components/Home/HomePage';
import DATA from "../src/Components/Data/products.json";
import ProductsList from './Components/Store/ProductsList';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductsDetails from './Components/Store/ProductsDetails';
import Navigation from './Components/Navigation/Navigation';
import Login from './Components/Authentication/Login';
import SignIn from './Components/Authentication/SignIn';
import AuthenticationProvider from './Components/Provider/AuthenticationProvider';
import SearchPage from './Components/Home/SearchPage';
import { useState } from 'react';

function App() {  
  
    const [searchText, setSearchText] = useState("")
    const ResultSearch =  searchText.length === 0
    ? []
    : DATA.filter(item => item.name.toLowerCase().includes(searchText.toLowerCase()));

    return (
      <BrowserRouter>
        <AuthenticationProvider>
          <Navigation />
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path="/:category" element={<ProductsList data={DATA} />} />
            <Route path="/:category/:id" element={<ProductsDetails data={DATA} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/search" element={<SearchPage searchText={searchText} setSearchText={setSearchText} data={ResultSearch} />} />
          </Routes>
        </AuthenticationProvider>
      </BrowserRouter>
    )
}

export default App
