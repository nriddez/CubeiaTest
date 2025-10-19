// // Dynamic filtering depending on choosed category 
// import React from 'react';
// import '../../css/Filters.css';

// function StudioFilter({ studio, setStudio, availableStudios = [] }) {
//   // Deduplicate studios by id
//   const uniqueStudios = Array.from(
//     new Map(availableStudios.map((s) => [s.id, s])).values()
//   );

//   return (
//     <select
//       value={studio}
//       onChange={(e) => setStudio(e.target.value)}
//       className="StudioFilter"
//     >
//       <option value="ALL">All Studios</option>
//       {uniqueStudios.map((s) => (
//         <option key={s.id} value={s.id}>
//           {s.name}
//         </option>
//       ))}
//     </select>
//   );
// }

// export default StudioFilter;


import React from 'react';
import '../../css/Filters.css';

function StudioFilter({ studio, setStudio, availableStudios = [] }) {
  // Deduplicate studios by id
  const uniqueStudios = Array.from(
    new Map(availableStudios.map((s) => [s.id, s])).values()
  );

  return (
    <div className="studio-thumbnails">
      <button
        className={studio === 'ALL' ? 'active' : ''}
        onClick={() => setStudio('ALL')}
      >
        All Studios
      </button>
      {uniqueStudios.map((s) => (
        <button
          key={s.id}
          className={studio === s.id ? 'active' : ''}
          onClick={() => setStudio(s.id)}
        >
          {s.name}
        </button>
      ))}
    </div>
  );
}

export default StudioFilter;
