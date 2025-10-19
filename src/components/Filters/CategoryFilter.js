//Filter between categories: ALL, Live Casino, SLots, etc. based on tags
// import React from 'react';
// import '../../css/Filters.css';

// function CategoryFilter({ category, setCategory, categories = [] }) {
//   return (
//     <select
//       value={category}
//       onChange={(e) => setCategory(e.target.value)}
//       className="CategoryFilter"
//     >
//       <option value="ALL">All categories</option>
//       {categories.map((cat) => (
//         <option key={cat.id} value={cat.name}>
//           {cat.name}
//         </option>
//       ))}
//     </select>
//   );
// }


// export default CategoryFilter;


import React from 'react';
import '../../css/Filters.css';

function CategoryFilter({ category, setCategory, categories = [] }) {
  return (
    <div className="category-thumbnails">
      <button
        className={category === 'ALL' ? 'active' : ''}
        onClick={() => setCategory('ALL')}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={category === cat.name ? 'active' : ''}
          onClick={() => setCategory(cat.name)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
