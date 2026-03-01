import React, { useEffect, useState } from "react";
import axios from "axios";
import HeroSlider from "../../components/HeroSlider";
import "./home.css";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import SlideProductLoading from "../../components/slideProducts/SlideProductLoading";
import PageTransition from "../../components/PageTransition";


const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const categories = [
  "skin-care",
  "beauty",
  "womens-shoes",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-watches",
];

function Home() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const results = await Promise.all(
          categories.map(async (category) => {
            const response = await api.get(`/products/category/${category}`, {
              signal: abortController.signal,
            });
            return { [category]: response.data.products };
          })
        );

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Error fetching products with Axios:", error);
          setError(
            error.response?.data?.message || 
            error.message || 
            "Failed to load products"
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();


    return () => abortController.abort();
  }, []);

  if (error) {
    return (
      <PageTransition>
        <div>
          <HeroSlider />
          <div className="error-message">
            <h3>Sorry, failed to load the products</h3>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="retry-button"
            >
              Try Again
            </button>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div>
        <HeroSlider />

        {loading
          ? categories.map((category) => <SlideProductLoading key={category} />)
          : categories.map((category) => (
              <SlideProduct
                key={category}
                data={products[category] || []}
                title={category.replace(/-/g, " ")}
              />
            ))}
      </div>
    </PageTransition>
  );
}

export default Home;