import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Product from "../../components/slideProducts/Product";
import "./categorypage.css";
import SlideProductLoading from "../../components/slideProducts/SlideProductLoading";
import PageTransition from "../../components/PageTransition";

function CategoryPage() {
  const { category } = useParams();
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://dummyjson.com/products/category/${category}`
        );
        setCategoryProducts(response.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching category products with Axios:", error);
        setError(error.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [category]);


  if (error) {
    return (
      <PageTransition key={category}>
        <div className="category_products">
          <div className="container">
            <div className="error-message">
              <h3>Sorry, an error occurred while loading the products</h3>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition key={category}>
      <div className="category_products">
        {loading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category} : {categoryProducts.limit || categoryProducts.products?.length || 0}
              </h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestias, voluptates?
              </p>
            </div>

            <div className="products">
              {categoryProducts.products?.map((item, index) => (
                <Product item={item} key={item.id || index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;