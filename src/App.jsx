import './App.scss';
import HomePage from './Components/Home/HomePage';
import DATA from "../src/Components/Data/products.json";
import ProductsList from './Components/Store/ProductsList';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductsDetails from './Components/Store/ProductsDetails';
import Navigation from './Components/Navigation/Navigation';

function App() {
  return (
    <BrowserRouter>
        <Navigation />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path="/:category" element={<ProductsList data={DATA} />} />
        <Route path="/:category/:id" element={<ProductsDetails data={DATA} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
