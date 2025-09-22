// const ProductList = ({products}) => {
//     return (
//         <div className= "row">

//             {products.map(product =>(
//                 <div className = "col-lg-4 col-md-6 col-sm-12 mb-4" key= {product.id}> 
//                   <div className = "card h-100">
//                     <img 
//                         src={product.imageUrl || 'https://placehold.co/600x400'}
//                         className= "card-img-top"
//                         alt={product.name} />
//                     <div className="card-body">
//                              <h5 className="card-title">{product.name}</h5>
//                              <p className="card-text">{product.description}</p>
//                              <p className="card-text"><strong>${product.price}</strong></p>
//                             </div>
//                   </div>
//                 </div>
//             )) }
//         </div>

//     )
// }
// export default ProductList;
// const ProductList = ({ products }) => {
//   if (!products || products.length === 0) {
//     return (
//       <div className="text-center py-5">
//         <h3>No products found</h3>
//         <p className="text-muted">Try adjusting your search or category filter.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="row">
//       {products.map(product => (
//         <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
//           <div className="card h-100 shadow-sm">
//             <img 
//               src={product.image || 'https://via.placeholder.com/300x200?text=Product+Image'} 
//               className="card-img-top" 
//               alt={product.name}
//               style={{height: '200px', objectFit: 'cover'}}
//             />
//             <div className="card-body d-flex flex-column">
//               <h5 className="card-title">{product.name}</h5>
//               <p className="card-text text-muted flex-grow-1">
//                 {product.description || 'No description available'}
//               </p>
//               <div className="mt-auto">
//                 <div className="d-flex justify-content-between align-items-center mb-2">
//                   <h6 className="text-success mb-0">${product.price.toFixed(2)}</h6>
//                   <small className="text-muted">
//                     {product.category?.name || 'No category'}
//                   </small>
//                 </div>
//                 <button className="btn btn-primary w-100">
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProductList;
const ProductList = ({products}) => {
    return (
        <div className= "row">
            {products.map(product =>(
                <div className = "col-lg-4 col-md-6 col-sm-12 mb-4" key= {product.id}> 
                  <div className = "card h-100">
                    <img 
                        src={product.imageUrl || 'https://placehold.co/600x400'}
                        className= "card-img-top"
                        alt={product.name} />
                    <div className="card-body">
                             <h5 className="card-title">{product.name}</h5>
                             <p className="card-text">{product.description}</p>
                             <p className="card-text"><strong>${product.price}</strong></p>
                            </div>
                  </div>
                </div>
            )) }
        </div>
    )
}
export default ProductList;