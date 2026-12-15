import { useEffect, useState } from "react";
import { CiCircleRemove } from "react-icons/ci";
import { getData } from "./Api";

const Cart = ({ cart }) => {
  const [cartProducts, setCartProducts] = useState([]);
  //  console.log("Cart prop:", cart);

  useEffect(() => {
    const promises = Object.keys(cart).map((id) => getData(id));

    Promise.all(promises).then((results) => {
      //  console.log("Results from API:", results);
      const products = results.map((product) => {
        return {
          ...product.data,
          quantity: cart[product.data.id],
        };
      });

      setCartProducts(products);
    });
  }, [cart]);

  //  console.log("Cart Products:", cartProducts);

  return (
    <div id="cart" className="w-screen flex flex-col items-center justify-start p-4 px-10 gap-4">
      <table className="w-4/5 border-collapse border border-gray-300 border border-gray-300 rounded-lg">
        <thead className="bg-gray-200 border-b border-gray-300">
          <tr>
            <th className="p-4 text-center">Products</th>
            <th className="p-4 text-center">Price</th>
            <th className="p-4 text-center">Quantity</th>
            <th className="p-4 text-center">Total</th>
          </tr>
        </thead>

        <tbody>
          {cartProducts.map((product) => (
            <tr key={product.id} className="border-b border-gray-300 border-b">
              <td className="p-4">
                <div className="flex items-center justify-start gap-8">
                  <button className="text-red-500">
                    <CiCircleRemove size={25} />
                  </button>

                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-16 h-16 object-contain"
                  />

                  <span>{product.title}</span>
                </div>
              </td>
              <td className="p-4 text-center">${product.price.toFixed(2)}</td>
              <td className="p-4 text-center">{product.quantity}</td>
              <td className="p-4 text-center">
                ${(product.price * product.quantity).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
        <div className=" flex items-center justify-around border-t border-gray-300">
          <div className="flex items-center justify-between gap-4 p-4">
            <input type="number" placeholder="Enter coupon code" className="border border-gray-400 rounded-md p-2" />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Apply</button>
          </div>
          <button className="bg-green-500 text-white rounded-md hover:bg-green-600 p-2 px-4">Update</button>
        </div>
      </table>
      <table className="w-2/5 border-collapse border border-gray-300 rounded-lg p-4">
        <thead className="bg-gray-200 border-b border-gray-300 ">
          <tr>
            <th className="p-4 text-center">Cart Total</th>
          </tr>
        </thead>
        <tbody>
          <tr className="">
            <div className="flex items-center justify-between p-3 px-4 border-b border-gray-300">
              <td>Subtotal</td>
              <td>${cartProducts.reduce((total, product) => total + (product.price * product.quantity), 0).toFixed(2)}</td>
            </div>
            <div className="flex items-center justify-between p-3 px-4 border-b border-gray-300">
              <td>Total</td>
              <td>${cartProducts.reduce((total, product) => total + (product.price * product.quantity), 0).toFixed(2)}</td>
            </div>
          </tr>
          <div className="flex items-center justify-end">
            <button className="bg-blue-500 text-white rounded-md hover:bg-blue-600 p-2 px-4 m-4">Proceed to Checkout</button>
          </div>
        </tbody>
      </table>
    </div>
  );
};

export default Cart;

/* {cartProducts.map((product) => (
        <div key={product.id}>
          <img src={product.images[0]} width="100" />
          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>Quantity: {product.quantity}</p>
        </div>
      ))}
*/
