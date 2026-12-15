import Search from "./Search";
import Short from "./Short";
import { useState, useEffect, useMemo } from "react";
import { getDataList } from "./Api";
import ProductCard from "./ProductCard";
import Button from "./Button";
import { Link } from "react-router";

const Dashboard = () => {
  const [Products, setProducts] = useState([]);
  const [SearchTerm, setSearchTerm] = useState("");
  const [SortTerm, setSortTerm] = useState("");

  useEffect(() => {
    getDataList().then(function (response) {
      setProducts(response.data.products);
    });
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    const search = SearchTerm.toLocaleLowerCase();
    const filteredProducts = Products.filter((product) =>
      `${product.title} ${product.category}`
        .toLocaleLowerCase()
        .includes(search),
    );

    return [...filteredProducts].sort((firstProduct, secondProduct) => {
      if (SortTerm === "name-asc") {
        return firstProduct.title.localeCompare(secondProduct.title);
      }
      if (SortTerm === "name-desc") {
        return secondProduct.title.localeCompare(firstProduct.title);
      }
      if (SortTerm === "price-asc") {
        return firstProduct.price - secondProduct.price;
      }
      if (SortTerm === "price-desc") {
        return secondProduct.price - firstProduct.price;
      }
      return 0;
    });
  }, [Products, SearchTerm, SortTerm]);

  return (
    <div className="p-4 px-10">
      <div className="dashboard flex justify-between items-center m-2">
        <Search setSearchTerm={setSearchTerm} />
        <Short setSortTerm={setSortTerm} />
      </div>

      <div id="productsList" className="grid grid-cols-3 gap-4">
        {filteredAndSortedProducts.map((product) => (
          <Link to={"/products/" + product.id}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
      <div id="pages" className="flex gap-1 m-2">
        <Button
          style="border border-gray-800 text-gray-600 rounded-sm p-2 hover:font-bold hover:border-2"
          text="1"
        />
        <Button
          style="border border-gray-800 text-gray-600 rounded-sm p-2 hover:font-bold hover:border-2"
          text="2"
        />
        <Button
          style="border border-gray-800 text-gray-600 rounded-sm p-2 hover:font-bold hover:border-2"
          text="..."
        />
      </div>
    </div>
  );
};

export default Dashboard;
