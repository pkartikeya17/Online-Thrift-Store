// const CategoryFilter = ({ categories, onSelect }) => {
//   return (
//     <select 
//       id="categorySelect" 
//       className="form-control" 
//       onChange={(e) => onSelect(e.target.value)}
//     >
//       <option value="">All Categories</option>
//       {categories.map(category =>(
//          <option key={category.id} value ={category.id} > {category.name}</option>
//        ))}
//     </select>
//   );
// };

// export default CategoryFilter;
// const CategoryFilter = ({ categories, onSelect }) => {
//   return (
//     <div>
//       <label htmlFor="categorySelect" className="form-label">Category</label>
//       <select 
//         id="categorySelect" 
//         className="form-control" 
//         onChange={(e) => onSelect(e.target.value)}
//       >
//         <option value="">All Categories</option>
//         {categories.map(category => (
//           <option key={category.categoryId} value={category.categoryId}>
//             {category.categoryName}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };

// export default CategoryFilter;
const CategoryFilter = ({ categories, onSelect }) => {
  return (
    <select 
      id="categorySelect" 
      className="form-control" 
      onChange={(e) => onSelect(e.target.value)}
    >
      <option value="">All Categories</option>
      {categories.map(category =>(
         <option key={category.categoryId} value ={category.categoryId} > {category.categoryName}</option>
       ))}
    </select>
  );
};

export default CategoryFilter;