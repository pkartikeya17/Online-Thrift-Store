const ProductList = ({ products }) => {
    if (!products || products.length === 0) {
        return (
            <div className="text-center py-5">
                <h3>No products found</h3>
                <p className="text-muted">Try adjusting your search or category filter.</p>
            </div>
        );
    }

    return (
        <div className="row">
            {products.map(product => (
                <div key={product.productId} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                    <div className="card h-100 shadow-sm">
                        <img 
                            src={product.image || 'https://via.placeholder.com/300x200?text=Product+Image'} 
                            className="card-img-top" 
                            alt={product.productName}
                            style={{height: '200px', objectFit: 'cover'}}
                        />
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title">{product.productName}</h5>
                            <p className="card-text text-muted flex-grow-1">
                                {product.description || 'No description available'}
                            </p>
                            <div className="mt-auto">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    {product.specialPrice && product.specialPrice < product.price ? (
                                        <div>
                                            <h6 className="text-success mb-0">
                                                ${product.specialPrice}
                                            </h6>
                                            <small className="text-muted text-decoration-line-through">
                                                ${product.price}
                                            </small>
                                        </div>
                                    ) : (
                                        <h6 className="text-success mb-0">
                                            ${product.price}
                                        </h6>
                                    )}
                                    <small className="text-muted">
                                        {product.category?.categoryName || 'No category'}
                                    </small>
                                </div>
                                <button className="btn btn-primary w-100">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;