import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./productdetails.css";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import ProductDetailsLoading from "./ProductDetailsLoading";
import SlideProductLoading from "../../components/slideProducts/SlideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";
import PageTransition from "../../components/PageTransition";
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});
function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [productError, setProductError] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);
  const [relatedError, setRelatedError] = useState(null);
  useEffect(() => {
    const abortController = new AbortController();

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setProductError(null);
        
        const response = await api.get(`/products/${id}`, {
          signal: abortController.signal,
        });
        
        setProduct(response.data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Error fetching product:", error);
          setProductError(error.response?.data?.message || error.message || "Failed to load product");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();

    return () => abortController.abort();
  }, [id]);

  useEffect(() => {
    if (!product?.category) return;

    const abortController = new AbortController();

    const fetchRelatedProducts = async () => {
      try {
        setLoadingRelatedProducts(true);
        setRelatedError(null);
        
        const response = await api.get(`/products/category/${product.category}`, {
          signal: abortController.signal,
        });

        const filteredProducts = response.data.products.filter(p => p.id !== product.id);
        setRelatedProducts(filteredProducts);
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error("Error fetching related products:", error);
          setRelatedError(error.message || "Failed to load related products");
        }
      } finally {
        setLoadingRelatedProducts(false);
      }
    };

    fetchRelatedProducts();

    return () => abortController.abort();
  }, [product?.category, product?.id]);
  if (productError && !loading) {
    return (
      <PageTransition key={id}>
        <div className="error-container">
          <h3>Sorry, failed to load product</h3>
          <p>{productError}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Try Again
          </button>
        </div>
      </PageTransition>
    );
  }
  if (!product && !loading && !productError) {
    return (
      <PageTransition key={id}>
        <div className="not-found-container">
          <h3>Product Not Found</h3>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => window.history.back()} className="back-btn">
            Go Back
          </button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition key={id}>
      <div>
        {loading ? (
          <ProductDetailsLoading />
        ) : (
          <div className="item_details">
            <div className="container">
              <ProductImages product={product} />
              <ProductInfo product={product} />
            </div>
          </div>
        )}

        {!loading && (
          <>
            {loadingRelatedProducts ? (
              <SlideProductLoading />
            ) : relatedError ? (
              <div className="related-error">
                <p>{relatedError}</p>
              </div>
            ) : relatedProducts.length > 0 ? (
              <SlideProduct
                key={product.category}
                data={relatedProducts}
                title={`Related Products - ${product.category.replace(/-/g, " ")}`}
              />
            ) : null}
          </>
        )}
      </div>
    </PageTransition>
  );
}
export default ProductDetails;