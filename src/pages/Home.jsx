import { useEffect, useState } from "react";
import Header from "../components/Header/Header";
import ProductCard from "../components/ProductCard/ProductCard";
import Loader from "../components/Loader/Loader";
import { fetchProducts } from "../services/api";
import "./Home.css";

function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const ITEMS_PER_LOAD = 6;

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleProducts]);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();

      setAllProducts(data);

      setVisibleProducts(data.slice(0, ITEMS_PER_LOAD));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = () => {
    const scrollTop = window.innerHeight + document.documentElement.scrollTop;

    const height = document.documentElement.offsetHeight;

    if (scrollTop + 1 >= height) {
      loadMoreProducts();
    }
  };

  const loadMoreProducts = () => {
    if (visibleProducts.length >= allProducts.length) return;

    setLoading(true);

    setTimeout(() => {
      const nextProducts = allProducts.slice(
        0,
        visibleProducts.length + ITEMS_PER_LOAD
      );

      setVisibleProducts(nextProducts);

      setLoading(false);
    }, 800);
  };

  return (
    <>
      <Header />

      <div className="home">
        <div className="products-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {loading && <Loader />}

        {!loading && visibleProducts.length >= allProducts.length && (
          <p className="end-message">
            You reached the end 🎉
          </p>
        )}
      </div>
    </>
  );
}

export default Home;