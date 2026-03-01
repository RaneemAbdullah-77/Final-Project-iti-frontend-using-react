import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

// إنشاء axios instance
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// الكategories المطلوبة للبحث
const ALLOWED_CATEGORIES = [
  "skin-care",
  "womens-shoes",
  "beauty",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-watches"
];

function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggestions([]);
  };



  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchTerm.trim()) {
        setSuggestions([]);
        return;
      }

      try {
        setLoading(true);

        const searchPromises = ALLOWED_CATEGORIES.map(async (category) => {
          try {
            const response = await api.get(`/products/category/${category}`);
            
            const matchingProducts = response.data.products.filter(product =>
              product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              product.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return matchingProducts;
          } catch (error) {
            console.error(`Error fetching category ${category}:`, error);
            return [];
          }
        });

        const results = await Promise.all(searchPromises);
        
        // دمج كل النتائج وأخذ أول 5 منتجات
        const allMatchingProducts = results.flat();
        const limitedSuggestions = allMatchingProducts.slice(0, 5);
        
        setSuggestions(limitedSuggestions);
      } catch (error) {
        console.error("Search Error:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(() => {
      fetchSuggestions();
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchTerm]);

  useEffect(() => {
    setSuggestions([]);
  }, [location]);

  return (
    <div className="searchBox_Container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search For Products"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoComplete="off"
        />
        <button type="submit" disabled={loading}>
          <FaSearch />
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <Link to={`/products/${item.id}`} key={item.id}>
              <li>
                <img src={item.images[0]} alt={item.title} />
                <span>{item.title}</span>
                <small className="category-tag">{item.category.replace(/-/g, ' ')}</small>
              </li>
            </Link>
          ))}
        </ul>
      )}

      {loading && searchTerm.trim() && (
        <div className="suggestions-loading">
          <span>Searching...</span>
        </div>
      )}
    </div>
  );
}

export default SearchBox;
