import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import CardListComponent from "../components/CardListComponent";
import SearchComp from "../components/SearchComp";
import DropdownFilter from "../components/DropdownFilter";
import PaginationComp from "../components/PaginationComp";



export default function ProductCategory() {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const onPageChange = (page) => {
    setCurrentPage(page);
    setLoading(true);
    getDataProducts();
  };

  function processSearch(event) {
    setSearchTitle(event.target.value);
    setLoading(true);
    let url = "";
    if (searchTitle !== "") {
      url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + 
      categoryId + 
      "&title=" + 
      searchTitle;
    } else {
      url = url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + 
      categoryId; + 
      "&limit=8" + 
      "&offset=" + 
      currentPage;
    }
    // console.log(searchTitle);
    getDataProducts(url);
  }

  function processSort( type) {
     //...products -> menyalin data API
      let sortedProducts = [...products];
      if (type === "harga-murah") {
        sortedProducts.sort((a, b) => a.price - b.price);
      } else if (type === "harga-mahal") {
        sortedProducts.sort((a, b) => b.price - a.price);
      } else if (type === "alfabet-turun") {
        sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
      } else if ("alfabet-naik") {
        sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
      }
      setProducts(sortedProducts);
  }

  async function getDataProducts(url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=8" + "&offset=" + currentPage 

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
      console.error(error.message);
    }
  }

  useEffect(() => {
    getDataProducts();
  }, [categoryId])



 return (
        <div className="block mx-auto w-4xl">
        <h1 className="text-4xl font-extrabold mb-10">
            Produk Kategori {products [0]?.category.name}
        </h1>
        <div className="flex gap-2">
            <SearchComp onKeyUpAction={processSearch} />
            <DropdownFilter onClickAction={processSort} />
        </div>
        {
             loading ? (
            <div className="flex justify-center">
                <Spinner aria-label="Default status example" />
                Sedang mengambil data
            </div>
        ) : (
        <CardListComponent data={products} type="product" />
        )
        }
        {
            searchTitle === "" ?
        (<div className="my-5">
          <PaginationComp currentPage={currentPage} onPageChange={onPageChange}/>
        </div>) : ""
    }
        </div>

    )
}