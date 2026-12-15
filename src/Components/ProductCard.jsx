import {} from 'react'
import {VscStarEmpty} from "react-icons/vsc";

const ProductCard = ({product}) => {
    console.log(product)
  return (
    <div key={product.id} className="product border border-gray-300 rounded-md p-1 px-4 m-2 bg-gray-200 shadow-xl shadow-gray-200">
        <div>
            <img src={product.images[0]} className="w-full p-2 bg-gray-100"/>
        </div>
        <div className="flex flex-col gap-1 p-2 ">
          <p className="text-sm font-bold text-gray-500">{product.category}</p>
          <h2 className="font-bold text-2xl text-gray-700">{product.title}</h2>
          <h2 className="font-bold text-xl text-gray-700">$ {product.price}</h2>
          <div className="flex text-amber-400 text-xl">
            <VscStarEmpty />
            <VscStarEmpty />
            <VscStarEmpty />
            <VscStarEmpty />
            <VscStarEmpty />
          </div>
        </div>
    </div>
  )
}

export default ProductCard

