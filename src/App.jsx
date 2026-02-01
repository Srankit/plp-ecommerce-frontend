import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./components/Products";
import ProductListing from "./pages/ProductListing";
import ProductCard from "./components/Cart";

import Navbar from "./components/Navbar";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/productListing" element={<ProductListing />} />
        <Route path="/cart" element={<ProductCard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
