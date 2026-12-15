import { useState } from "react";
import { Route, Routes, } from "react-router";
import Header from "./Components/Header";
import Dashboard from "./Components/Dashboard";
import ProductDetails from "./Components/ProductDetails";
import Footer from "./Components/Footer";
import Cart from "./Components/Cart"

const App = () => {

  const savedDataString = localStorage.getItem('my-cart') || "{}" ;
  const SavedData = JSON.parse(savedDataString);

  const [cart, setCart] = useState(SavedData);
  
function AddToCart(ProductId, Quantity){
  const oldCount = cart[ProductId] || 0 ;
  const newCart = {...cart, [ProductId] : oldCount + Number(Quantity) }
  console.log(newCart, "New Cart")
  setCart(newCart)
  const cartString = JSON.stringify(newCart)
  localStorage.setItem('my-cart', cartString);
}

const totalItems = Object.keys(cart)
console.log(totalItems, "Total Items")
  const totalCarts = +totalItems.length;


console.log(cart)

  return (
    <div className="h-screen box-border flex flex-col items-center justify-around">
      <Header totalCarts={totalCarts}/>
      <div className="grow flex">
        <Routes>
          <Route path="/" element={<Dashboard />}></Route>
          <Route path="/products/:id/" element={<ProductDetails AddToCart={AddToCart} />}></Route>
          <Route path="/cart" element={<Cart cart={cart} />}></Route>
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
