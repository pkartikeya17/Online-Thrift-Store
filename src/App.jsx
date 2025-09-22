import { useEffect, useState } from 'react'
import ProductList from './ProductList'
import './App.css'
import CategoryFilter from './CategoryFilter';


function App() {
  
  const[products , setProducts] = useState([]);
  const[categories , setCategories] = useState([]);
  const[selectedCategory , setSelectedCategory] = useState(null);
  const[searchTerm , setSearchTerm] = useState("");
  const[sortOrder , setSortOrder] = useState("asc");

  useEffect(()=> {
    fetch('http://localhost:8080/api/products')
         .then(response => response.json())
         .then(data => setProducts(data));

          fetch('http://localhost:8080/api/products')
         .then(response => response.json())
         .then(data => setCategories(data));
  } , []);

    const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    };

     const handleSortChange = (event) => {
    setSortTerm(event.target.value);
    };

     const handleCategorySelect = (categoryID) => {
    setSelectedCategory(categoryID ? Number(categoryID) : null);
    };
    
    const filteredProducts = products
              .filter(product =>{
                  return(
                    (selectedCategory ? product.category.id === selectedCategory: true)
                    && 
                    product.name.toLowerCase().includes(searchTerm.toLowerCase())
                  )
              })
              .sort((a,b) => {
                if(sortOrder === "asc"){
                  return a.price - b.price;
                }else {
                  return b.price - a.price;
                }
              });

  return (

    <div className ='container'>
      <h1 className = 'my-4'> Product Catalog </h1>

      <div className = 'row align-item-center mb-4'>
       <div className = 'col-md-3 col-sm-12'>

       <CategoryFilter categories ={categories} onSelect ={handleCategorySelect}/>
       </div>
        
       <div className = 'col-md-5 col-sm-12 mb-12'> 
        <input
        type='text'
        className='form-control'
        placeholder='Search for products'
        onChange = {handleSearchChange}
        />
      </div>
      <div className = 'col-md-4 col-sm-12 mb-2'>
        <select className = 'form-control' onChange={handleSortChange}>
          <option value ="asc">Sort by Price : Low to High</option>
          <option value ="desc">Sort by Price :  High to Low</option>
        </select>
      </div>
      </div>

       <div>
        {filteredProducts.length ? (
         // Display products 
        <ProductList products = {filteredProducts}/>
        )  :  (
          <p> No products Found</p>
        )}
       </div>
    </div>
  )
}

export default App
// import { useEffect, useState } from 'react'
// import ProductList from './ProductList'
// import CategoryFilter from './CategoryFilter'
// import './App.css'

// function App() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOrder, setSortOrder] = useState("asc");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         // Fetch categories from your backend
//         const categoriesResponse = await fetch('http://localhost:8080/api/public/categories');
//         if (!categoriesResponse.ok) {
//           throw new Error(`HTTP error! status: ${categoriesResponse.status}`);
//         }
//         const categoriesData = await categoriesResponse.json();
//         setCategories(categoriesData);

//         // Try to fetch products (your backend might not have this endpoint yet)
//         try {
//           const productsResponse = await fetch('http://localhost:8080/api/public/products');
//           if (productsResponse.ok) {
//             const productsData = await productsResponse.json();
//             setProducts(productsData);
//           } else {
//             // Create sample products based on categories
//             const sampleProducts = createSampleProducts(categoriesData);
//             setProducts(sampleProducts);
//           }
//         } catch (productError) {
//           console.log('Products endpoint not available, using sample data');
//           const sampleProducts = createSampleProducts(categoriesData);
//           setProducts(sampleProducts);
//         }

//       } catch (err) {
//         console.error('Error fetching data:', err);
//         setError('Failed to connect to backend server. Using sample data.');
        
//         // Fallback sample data
//         const sampleCategories = [
//           { categoryId: 1, categoryName: 'Electronics' },
//           { categoryId: 2, categoryName: 'Clothing' },
//           { categoryId: 3, categoryName: 'Books' }
//         ];
//         setCategories(sampleCategories);
//         setProducts(createSampleProducts(sampleCategories));
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   // Create sample products for demo
//   const createSampleProducts = (cats) => {
//     return [
//       {
//         id: 1,
//         name: 'Smartphone',
//         description: 'Latest Android smartphone with amazing features',
//         price: 699.99,
//         image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
//         category: { id: 1, name: 'Electronics' }
//       },
//       {
//         id: 2,
//         name: 'Laptop',
//         description: 'High-performance laptop for work and gaming',
//         price: 1299.99,
//         image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
//         category: { id: 1, name: 'Electronics' }
//       },
//       {
//         id: 3,
//         name: 'T-Shirt',
//         description: 'Comfortable cotton t-shirt in various colors',
//         price: 29.99,
//         image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop',
//         category: { id: 2, name: 'Clothing' }
//       },
//       {
//         id: 4,
//         name: 'Jeans',
//         description: 'Classic blue jeans with perfect fit',
//         price: 79.99,
//         image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=200&fit=crop',
//         category: { id: 2, name: 'Clothing' }
//       },
//       {
//         id: 5,
//         name: 'Programming Book',
//         description: 'Learn modern web development techniques',
//         price: 49.99,
//         image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop',
//         category: { id: 3, name: 'Books' }
//       }
//     ];
//   };

//   const handleSearchChange = (event) => {
//     setSearchTerm(event.target.value);
//   };

//   const handleSortChange = (event) => {
//     setSortOrder(event.target.value);
//   };

//   const handleCategorySelect = (categoryId) => {
//     setSelectedCategory(categoryId ? Number(categoryId) : null);
//   };

//   const filteredProducts = products
//     .filter(product => {
//       const matchesCategory = selectedCategory ? product.category?.id === selectedCategory : true;
//       const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                            (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()));
//       return matchesCategory && matchesSearch;
//     })
//     .sort((a, b) => {
//       return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
//     });

//   if (loading) {
//     return (
//       <div className="container d-flex justify-content-center align-items-center" style={{minHeight: '100vh'}}>
//         <div className="text-center">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//           <p className="mt-3">Loading products...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       <h1 className="my-4 text-center">ModernCart - Product Catalog</h1>

//       {error && (
//         <div className="alert alert-warning" role="alert">
//           <strong>Connection Issue:</strong> {error}
//         </div>
//       )}

//       <div className="row align-items-center mb-4">
//         <div className="col-md-3 col-sm-12 mb-2">
//           <CategoryFilter 
//             categories={categories} 
//             onSelect={handleCategorySelect}
//           />
//         </div>
        
//         <div className="col-md-5 col-sm-12 mb-2"> 
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search for products..."
//             value={searchTerm}
//             onChange={handleSearchChange}
//           />
//         </div>

//         <div className="col-md-4 col-sm-12 mb-2">
//           <select className="form-control" value={sortOrder} onChange={handleSortChange}>
//             <option value="asc">Sort by Price: Low to High</option>
//             <option value="desc">Sort by Price: High to Low</option>
//           </select>
//         </div>
//       </div>

//       <div>
//         {filteredProducts.length ? (
//           <ProductList products={filteredProducts} />
//         ) : (
//           <div className="alert alert-info text-center">
//             <h5>No products found</h5>
//             <p>Try adjusting your search terms or category filter.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default App
// import { useEffect, useState } from 'react'
// import ProductList from './ProductList'
// import CategoryFilter from './CategoryFilter'
// import './App.css'

// function App() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [sortOrder, setSortOrder] = useState("asc");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         setError(null);

//         // Try to fetch from your backend
//         const categoriesResponse = await fetch('http://localhost:8080/api/public/categories');
//         if (!categoriesResponse.ok) {
//           throw new Error(`HTTP error! status: ${categoriesResponse.status}`);
//         }
//         const categoriesData = await categoriesResponse.json();
//         setCategories(categoriesData);

//         const productsResponse = await fetch('http://localhost:8080/api/public/products');
//         if (productsResponse.ok) {
//           const productsData = await productsResponse.json();
//           setProducts(productsData);
//         } else {
//           // Fallback sample data
//           const sampleProducts = [
//             {
//               id: 1,
//               name: 'Sample Product',
//               description: 'This is a sample product',
//               price: 99.99,
//               imageUrl: 'https://via.placeholder.com/300x200',
//               category: { id: 1, name: 'Electronics' }
//             }
//           ];
//           setProducts(sampleProducts);
//         }

//       } catch (err) {
//         console.error('Error fetching data:', err);
//         setError('Failed to connect to backend server. Using sample data.');
        
//         // Fallback data
//         const sampleCategories = [
//           { categoryId: 1, categoryName: 'Electronics' },
//           { categoryId: 2, categoryName: 'Clothing' }
//         ];
//         const sampleProducts = [
//           {
//             id: 1,
//             name: 'Sample Product',
//             description: 'This is a sample product',
//             price: 99.99,
//             imageUrl: 'https://via.placeholder.com/300x200',
//             category: { id: 1, name: 'Electronics' }
//           }
//         ];
//         setCategories(sampleCategories);
//         setProducts(sampleProducts);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleSearchChange = (event) => {
//     setSearchTerm(event.target.value);
//   };

//   const handleSortChange = (event) => {
//     setSortOrder(event.target.value);
//   };

//   const handleCategorySelect = (categoryId) => {
//     setSelectedCategory(categoryId ? Number(categoryId) : null);
//   };

//   const filteredProducts = products
//     .filter(product => {
//       const matchesCategory = selectedCategory ? product.category?.id === selectedCategory : true;
//       const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
//       return matchesCategory && matchesSearch;
//     })
//     .sort((a, b) => {
//       return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
//     });

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="container">
//       <h1 className="my-4 text-center">Product Catalog</h1>

//       {error && (
//         <div className="alert alert-warning" role="alert">
//           {error}
//         </div>
//       )}

//       <div className="row mb-4">
//         <div className="col-md-4">
//           <CategoryFilter 
//             categories={categories} 
//             onSelect={handleCategorySelect}
//           />
//         </div>
//         <div className="col-md-4">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search products..."
//             value={searchTerm}
//             onChange={handleSearchChange}
//           />
//         </div>
//         <div className="col-md-4">
//           <select className="form-control" value={sortOrder} onChange={handleSortChange}>
//             <option value="asc">Price: Low to High</option>
//             <option value="desc">Price: High to Low</option>
//           </select>
//         </div>
//       </div>

//       <ProductList products={filteredProducts} />
//     </div>
//   )
// }

// export default App
// import { useState } from 'react'

// function App() {
//   // Sample data for testing
//   const [products] = useState([
//     {
//       id: 1,
//       name: 'Laptop',
//       description: 'High-performance laptop',
//       price: 999.99,
//       imageUrl: 'https://via.placeholder.com/300x200?text=Laptop',
//       category: { id: 1, name: 'Electronics' }
//     },
//     {
//       id: 2,
//       name: 'T-Shirt',
//       description: 'Cotton t-shirt',
//       price: 19.99,
//       imageUrl: 'https://via.placeholder.com/300x200?text=T-Shirt',
//       category: { id: 2, name: 'Clothing' }
//     }
//   ]);

//   return (
//     <div className="container mt-4">
//       <h1 className="text-center mb-4">ModernCart - Product Catalog</h1>
      
//       <div className="row">
//         {products.map(product => (
//           <div key={product.id} className="col-md-6 mb-4">
//             <div className="card h-100">
//               <img 
//                 src={product.imageUrl} 
//                 className="card-img-top" 
//                 alt={product.name}
//                 style={{height: '200px', objectFit: 'cover'}}
//               />
//               <div className="card-body">
//                 <h5 className="card-title">{product.name}</h5>
//                 <p className="card-text">{product.description}</p>
//                 <p className="card-text"><strong>${product.price}</strong></p>
//                 <button className="btn btn-primary">Add to Cart</button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default App