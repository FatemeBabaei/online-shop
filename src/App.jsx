import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProductsList from './Components/Store/ProductsList';
import DATA from "../src/Components/Data/products.json";
import HomePage from './Components/Home/HomePage';
import './App.scss';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path="/:category" element={<ProductsList data={DATA} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
