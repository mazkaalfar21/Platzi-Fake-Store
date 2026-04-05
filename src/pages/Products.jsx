import { useEffect, useState } from "react";
import { Card, Badge, Button, Spinner } from "flowbite-react";
import SearchComp from "../components/SearchComp";
import DropdownFilter from "../components/DropdownFilter";
import PaginationComp from "../components/PaginationComp";
import CardListComponent from "../components/CardListComponent";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
    setLoading(false);
    getProducts();
  };

  function processSearch(event) {
    setSearchTitle(event.target.value);
    setLoading(false);

    let url = "";
    if (searchTitle !== "") {
      url = 
        "https://api.escuelajs.co/api/v1/products?" + 
        "&title=" +
        searchTitle;
    } else {
      url =
        "https://api.escuelajs.co/api/v1/products?" +
        "&limit=8" +
        "&offset="
        currentPage;
    }



    getProducts(url);
  }

  function processSort(type) {
    let sortedProducts
= [...products];

    if (type === "harga-murah") {
      sortedProducts.sort((a, b) => a.price - b.price);
    } else if (type === "harga-mahal") {
      sortedProducts.sort((a, b) => b.price - a.price);
    } else if (type === "alfabet-turun") {
      sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type === "alfabet-naik") {
      sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
    }

    setProducts(sortedProducts);
  }

  async function getProducts(
    url = "https://api.escuelajs.co/api/v1/products?" + "&limit=8" + "&offset=" +
      currentPage,
  ) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setProducts(result);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="block mx-auto w-4xl">
      <div className="px-10 py-10">
        <h1 className="text-3xl font-bold text-center">
          Daftar Lengkap Produk
        </h1>

        <div className="flex gap-2 py-10">
          <SearchComp onKeyUpAction={processSearch} />
          <DropdownFilter onClickAction={processSort} />
        </div>

        {loading ? (
          <div className="flex justify-center">
            <Spinner aria-label="Loading products" />
            Sedang mengambil data
          </div>
        ) : (
          <CardListComponent data={products} type="product" />
        )}

        {searchTitle === "" ? (
          <div className="my-5">
            <PaginationComp
              currentPage={currentPage}
              onPageChange={onPageChange}
            />
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}