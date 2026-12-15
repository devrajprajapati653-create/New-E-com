import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getData } from "./Api";
import { VscStarEmpty } from "react-icons/vsc";
import { TiArrowBack } from "react-icons/ti";

const ProductDetails = ({AddToCart}) => {
  const [Product, setProduct] = useState("");
  const [Quantity, setQuantity] = useState(1);

  const id = +useParams().id;

  useEffect(() => {
    getData(id).then(function (response) {
      setProduct(response.data);
    });
  }, [id]);

  function QuantityChange(e){
    setQuantity(Number(e.target.value))
  }


  function AddButton(){
    AddToCart(id, Quantity)
  }



  return (
    <div className="mx-12 m-3 p-6 flex gap-8 bg-indigo-100 rounded-2xl relative">
      <div className="w-1/3 bg-gray-100 rounded-xl">
        <img src={Product.images} alt={Product.title} className="" />
      </div>
      <div className="w-2/3 py-6 p-2 flex flex-col gap-4">
        <h1 className="font-bold text-3xl">{Product.title}</h1>
        <h4 className="text-gray-600 text-xl font-bold"> $ {Product.price}</h4>
        <p className="text-xl text-gray-400">{Product.description}</p>
        <div className="flex text-amber-400 text-xl">
          <VscStarEmpty />
          <VscStarEmpty />
          <VscStarEmpty />
          <VscStarEmpty />
          <VscStarEmpty />
        </div>
        <div className="flex gap-3">
          <input 
           type={"number"}
           value={Quantity}
           onChange={QuantityChange}
           className="rounded-lg w-12 p-1" />
          <button onClick={AddButton} className="text-yellow-300 bg-black p-1 px-3 rounded-lg">
            Add To Cart
          </button>
        </div>
        <div className="px-4 flex justify-between">
          {id > 1 && ( <Link className="" to={"/products/" + (id - 1)}>← Previous</Link>)}
          <Link className="" to={"/products/" + (id + 1)}>→ Next</Link>
        </div>
      </div>
      <Link to={"/"} className="absolute top-0 left-0">
        <TiArrowBack
          size={35}
          className="absolute top-0 left-0 border border-black rounded-2xl"
        />
      </Link>
    </div>
  );
};

export default ProductDetails;
