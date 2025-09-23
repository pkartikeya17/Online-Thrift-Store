import { useEffect, useState } from 'react'
import ProductList from './ProductList'
import CategoryFilter from './CategoryFilter'
import './App.css'

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch categories
        const categoriesResponse = await fetch('http://localhost:8080/api/public/categories');
        if (!categoriesResponse.ok) {
          throw new Error(`Failed to fetch categories: ${categoriesResponse.status}`);
        }
        const categoriesData = await categoriesResponse.json();
        setCategories(categoriesData);

        // Fetch products
        const productsResponse = await fetch('http://localhost:8080/api/public/products');
        if (!productsResponse.ok) {
          throw new Error(`Failed to fetch products: ${productsResponse.status}`);
        }
        const productsData = await productsResponse.json();
        setProducts(productsData);

      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
        
        // Fallback data for development
        setCategories([
          { categoryId: 1, categoryName: 'Electronics' },
          { categoryId: 2, categoryName: 'Clothing' },
          { categoryId: 3, categoryName: 'Home & Kitchen' }
        ]);
        
        setProducts([
          {
            productId: 1,
            productName: 'Sample Product',
            description: 'This is a sample product for testing',
            price: 99.99,
            specialPrice: 89.99,
            image: 'https://via.placeholder.com/300x200',
            category: { categoryId: 1, categoryName: 'Electronics' }
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId ? Number(categoryId) : null);
  };

  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory 
        ? product.category?.categoryId === selectedCategory 
        : true;
      const matchesSearch = product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      const priceA = a.specialPrice || a.price;
      const priceB = b.specialPrice || b.price;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center" style={{minHeight: '100vh'}}>
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="my-4 text-center">Product Catalog</h1>

      {error && (
        <div className="alert alert-warning" role="alert">
          <strong>Connection Issue:</strong> {error}. Using fallback data for demonstration.
        </div>
      )}

      <div className="row align-items-center mb-4">
        <div className="col-md-3 col-sm-12 mb-2">
          <CategoryFilter 
            categories={categories} 
            onSelect={handleCategorySelect}
          />
        </div>
        
        <div className="col-md-5 col-sm-12 mb-2"> 
          <input
            type="text"
            className="form-control"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        <div className="col-md-4 col-sm-12 mb-2">
          <select className="form-control" value={sortOrder} onChange={handleSortChange}>
            <option value="asc">Sort by Price: Low to High</option>
            <option value="desc">Sort by Price: High to Low</option>
          </select>
        </div>
      </div>

      <div>
        {filteredProducts.length ? (
          <ProductList products={filteredProducts} />
        ) : (
          <div className="alert alert-info text-center">
            <h5>No products found</h5>
            <p>Try adjusting your search terms or category filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App