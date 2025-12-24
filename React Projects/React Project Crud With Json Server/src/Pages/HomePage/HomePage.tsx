// import React, { useEffect, useState } from 'react'
// import { useLoaderData } from 'react-router-dom'

// function HomePage() {


//   const allProduct = useLoaderData()
//   //  3
//   // 6ny default aama all rakhavanu j 
//   const [cat, setCat] = useState(["All"])

//   // 8  je button par click karu e category ne kyak ma store karva state
//   // 9 niche onclick par value get karavi
//   const [filterCategory, setFilterCategory] = useState("All")

//   // 1 allproduct mathi badhi category ne variable ma store karyo
//   useEffect(() => {
//     let allcategory = allProduct.map(q => q.category);
//     // 2 set unique value aape etle aamathi again array ma aapi devanu
//     const mySet = new Set(allcategory);
//     // 4
//     // 7 cat ni badhi product + filtr
//     setCat([...cat, ...mySet]);
//     console.log(allcategory)
//   }, [allProduct])

//   return (
//     <div className="p-6">
//       <h2 className="text-3xl font-bold mb-6">Products</h2>

//       {/* 5 */}
//       <div className="w-full p-4">
//         <h2 className="text-xl font-semibold mb-3">Filter by Category</h2>

//         <div className="flex flex-wrap gap-3">
//           {cat.map((e, i) => (
//             <button
//             // 9 aaya value levani nathi je vlue chhe already ene get krvani
//               onClick={() => setFilterCategory(e)}
//               key={i}
//               className="
//           px-5 py-2
//           bg-white
//           border border-gray-300
//           rounded-xl
//           shadow-sm
//           hover:shadow-md
//           transition
//           hover:bg-gray-100
//           text-gray-700
//           font-medium
//         "
//             >
//               {e}
//             </button>
//           ))}
//         </div>
//       </div>



//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {allProduct.map((e: any, i: number) => (
//           <div
//             key={i}
//             className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition border"
//           >
//             {/* Product Image */}
//             <img
//               src={e.image}
//               alt={e.name}
//               className="w-full h-48 object-cover rounded-md mb-3"
//             />

//             {/* Product Info */}
//             <h3 className="text-xl font-semibold">{e.name}</h3>

//             <p className="text-gray-600 text-sm mt-1">{e.description}</p>

//             <p className="text-lg font-bold text-green-600 mt-3">
//               ₹{e.price}
//             </p>

//             <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
//               View Details {filterCategory}
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default HomePage

// --------------------------------------------------------------------
import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function HomePage() {

  const allProduct = useLoaderData()

  // All categories
  const [cat, setCat] = useState(["All"])

  // Selected Category (string)
  const [filterCategory, setFilterCategory] = useState("All")

  // Extract unique categories
  useEffect(() => {
    let allcategory = allProduct.map(q => q.category)
    const mySet = new Set(allcategory)

    // Only once → proper category list
    setCat(["All", ...mySet])
  }, [allProduct])

  // FILTERED PRODUCT LIST
  const filteredProducts = filterCategory === "All"
    ? allProduct
    : allProduct.filter(p => p.category === filterCategory)

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Products</h2>

      {/* CATEGORY BUTTONS */}
      <div className="w-full p-4">
        <h2 className="text-xl font-semibold mb-3">Filter by Category</h2>

        <div className="flex flex-wrap gap-3">
          {cat.map((e, i) => (
            <button
              key={i}
              onClick={() => setFilterCategory(e)}
              className={`
                px-5 py-2 rounded-xl font-medium transition shadow-sm border
                ${filterCategory === e
                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }
              `}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((e, i) => (
          <div
            key={i}
            className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition border"
          >
            <img
              src={e.image}
              alt={e.name}
              className="w-full h-48 object-cover rounded-md mb-3"
            />

            <h3 className="text-xl font-semibold">{e.name}</h3>

            <p className="text-gray-600 text-sm mt-1">{e.description}</p>

            <p className="text-lg font-bold text-green-600 mt-3">
              ₹{e.price}
            </p>

            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomePage
