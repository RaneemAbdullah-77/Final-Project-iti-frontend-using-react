import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { IoMdMenu } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { Link, useLocation } from 'react-router-dom';
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa6";

// إنشاء axios instance
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const NavLinks = [
  {title: "Home" , link : "/"},
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
]

// الكategories المطلوبة فقط
const ALLOWED_CATEGORIES = [
  "skin-care",
  "womens-shoes",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-watches"
];

function BtmHeader() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // إغلاق القائمة عند تغيير الصفحة
  useEffect(() => {
    setIsCategoryOpen(false);
  }, [location]);

  // جلب الكategories وتصفيتها
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await api.get('/products/categories');
        
        // تصفية الكategories لعرض المطلوبة فقط
        const filteredCategories = response.data.filter(category => {
          const categorySlug = category.slug || category;
          return ALLOWED_CATEGORIES.includes(categorySlug);
        });
        
        setCategories(filteredCategories);
        setError(null);
      } catch (error) {
        console.error("Error fetching categories with Axios:", error);
        setError(error.message || "Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className='btm_header'>
      <div className="container">
        <nav className="nav">
          <div className="category_nav">
            <div 
              className="category_btn" 
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
              <IoMdMenu />
              <p>Browse Category</p>
              <MdOutlineArrowDropDown />
            </div>

            <div className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}>
              {loading ? (
                <div className="category_loading">Loading categories...</div>
              ) : error ? (
                <div className="category_error">{error}</div>
              ) : (
                
                categories.map((category) => (
                  <Link 
                    key={category.slug || category} 
                    to={`/category/${category.slug || category}`}
                  >
                    {category.name || category.replace(/-/g, ' ')}
                  </Link>
                ))
              )}
            </div>
          </div>

          <div className="nav_links">
            {NavLinks.map((item) => (
              <li 
                key={item.link} 
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link to={item.link}>{item.title}</Link>
              </li>
            ))}
          </div>
        </nav>

        <div className="sign_regs_icon">
          <Link to="/"><PiSignInBold /></Link>
          <Link to="/"><FaUserPlus /></Link>
        </div>
      </div>
    </div>
  );
}

export default BtmHeader;