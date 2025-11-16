// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Menu = () => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState('');

//   // Sample food data - in a real app, this would come from an API
//   const [foodItems] = useState([
//     { id: 1, name: 'Chicken masala', price: 150.0, description: 'A flavorful dish of chicken pieces in a rich, spicy masala gravy', tags: '#Nonveg, #Chicken, #Curry' },
//     { id: 2, name: 'Butter chicken masala', price: 150.0, description: 'Creamy and delicious butter chicken in a rich tomato-based gravy', tags: '#Nonveg, #Chicken, #Curry' },
//     { id: 3, name: 'Egg biryani', price: 150.0, description: 'A flavorful dish of hard-boiled eggs, fragrant basmati rice, and aromatic spices', tags: '#Nonveg, #Egg, #rice'},
//     { id: 4, name: 'Egg Curry', price: 100.0, description: 'Delicious hard-boiled eggs in a spicy curry sauce', tags: '#Nonveg, #Egg, #Curry' },
//     { id: 5, name: 'Egg masala', price: 100.0, description: 'Sliced boiled eggs in a rich masala gravy', tags: '#Nonveg, #Egg, #Curry' },
//     { id: 6, name: 'Chilli Chicken', price: 150.0, description: 'Spicy chicken stir-fried with bell peppers and onions', tags: '#Nonveg, #Chicken, #Spicy' },
//     { id: 7, name: 'Chicken lollipop', price: 200.0, description: 'Crispy fried chicken wings with aromatic spices', tags: '#Nonveg, #Chicken, #Appetizer' },
//     { id: 8, name: 'Butter Naan', price: 250.0, description: 'Soft and buttery Indian flatbread', tags: '#Veg, #Bread, #Side'},
//     { id: 9, name: 'Lucknow Biryani', price: 240.0, description: 'Aromatic biryani with tender chicken and fragrant rice', tags: '#Nonveg, #Chicken, #rice' },
//     { id: 10, name: 'Donne biryani', price: 199.0, description: 'Traditional biryani served in a banana leaf bowl', tags: '#Nonveg, #Chicken, #rice' },
//   ]);

//   const [customItems, setCustomItems] = useState([]);

//   useEffect(() => {
//     try {
//       const saved = JSON.parse(localStorage.getItem('customFoodItems') || '[]');
//       setCustomItems(Array.isArray(saved) ? saved : []);
//     } catch {
//       setCustomItems([]);
//     }
//   }, []);

//   const allItems = [...customItems, ...foodItems];

//   const filteredItems = allItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleFoodClick = (id) => {
//     navigate(`/update-food/${id}`);
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Search Bar and Add Food Button */}
//       <div className="flex justify-center items-center mb-8 p-6 space-x-4">
//         <div className="flex-1 max-w-md">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
//             />
//             {/* <span className="absolute right-4 top-3.5 text-gray-400 text-lg">🔍</span> */}
//           </div>
//         </div>
//         <button
//           onClick={() => navigate('/add-food')}
//           className="bg-yellow-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-md"
//         >
//           Add Food
//         </button>
//       </div>

//       {/* Food Items Grid */}
//       <div className="px-6 pb-6">
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//           {filteredItems.map((item) => (
//             <div
//               key={item.id}
//               onClick={() => handleFoodClick(item.id)}
//               className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition transform hover:scale-105"
//             >
//               <div className="w-full h-48 bg-gray-200 overflow-hidden">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-full object-cover"
//                   onError={(e) => {
//                     e.target.src = 'https://via.placeholder.com/400x400?text=' + item.name;
//                   }}
//                 />
//               </div>
//               <div className="p-4">
//                 <h3 className="text-base font-semibold text-gray-800 mb-3">{item.name}</h3>
//                 <div className="flex justify-start items-center">
//                   <span className="bg-yellow-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                     {item.price.toFixed(1)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Menu;




// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Menu = () => {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [customItems, setCustomItems] = useState([]);

//   const foodItems = [
//     { id: 1, name: 'Chicken masala', price: 150.0, description: 'A flavorful dish of chicken pieces in a rich, spicy masala gravy', tags: '#Nonveg, #Chicken, #Curry' },
//     { id: 2, name: 'Butter chicken masala', price: 150.0, description: 'Creamy and delicious butter chicken in a rich tomato-based gravy', tags: '#Nonveg, #Chicken, #Curry' },
//     { id: 3, name: 'Egg biryani', price: 150.0, description: 'A flavorful dish of hard-boiled eggs, fragrant basmati rice, and aromatic spices', tags: '#Nonveg, #Egg, #rice'},
//     { id: 4, name: 'Egg Curry', price: 100.0, description: 'Delicious hard-boiled eggs in a spicy curry sauce', tags: '#Nonveg, #Egg, #Curry' },
//     { id: 5, name: 'Egg masala', price: 100.0, description: 'Sliced boiled eggs in a rich masala gravy', tags: '#Nonveg, #Egg, #Curry' },
//     { id: 6, name: 'Chilli Chicken', price: 150.0, description: 'Spicy chicken stir-fried with bell peppers and onions', tags: '#Nonveg, #Chicken, #Spicy' },
//     { id: 7, name: 'Chicken lollipop', price: 200.0, description: 'Crispy fried chicken wings with aromatic spices', tags: '#Nonveg, #Chicken, #Appetizer' },
//     { id: 8, name: 'Butter Naan', price: 250.0, description: 'Soft and buttery Indian flatbread', tags: '#Veg, #Bread, #Side'},
//     { id: 9, name: 'Lucknow Biryani', price: 240.0, description: 'Aromatic biryani with tender chicken and fragrant rice', tags: '#Nonveg, #Chicken, #rice' },
//     { id: 10, name: 'Donne biryani', price: 199.0, description: 'Traditional biryani served in a banana leaf bowl', tags: '#Nonveg, #Chicken, #rice' },
//   ];

//   useEffect(() => {
//     const loadItems = () => {
//       try {
//         const saved = JSON.parse(localStorage.getItem('customFoodItems') || '[]');
//         setCustomItems(Array.isArray(saved) ? saved : []);
//       } catch {
//         setCustomItems([]);
//       }
//     };

//     loadItems();

//     document.addEventListener('visibilitychange', () => {
//       if (document.visibilityState === 'visible') {
//         loadItems();
//       }
//     });

//     return () => {
//       document.removeEventListener('visibilitychange', () => {});
//     };
//   }, []);

//   const allItems = [...customItems, ...foodItems];

//   const filteredItems = allItems.filter(item =>
//     item.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleFoodClick = (id) => {
//     navigate(`/update-food/${id}`);
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       <div className="flex justify-center items-center mb-8 p-6 space-x-4">
//         <div className="flex-1 max-w-md">
//           <input
//             type="text"
//             placeholder="Search"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
//           />
//         </div>
//         <button
//           onClick={() => navigate('/add-food')}
//           className="bg-yellow-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-md"
//         >
//           Add Food
//         </button>
//       </div>

//       <div className="px-6 pb-6">
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
//           {filteredItems.map((item) => (
//             <div
//               key={item.id}
//               onClick={() => handleFoodClick(item.id)}
//               className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition transform hover:scale-105"
//             >
//               <div className="w-full h-48 bg-gray-200 overflow-hidden">
//                 <img
//                   src={item.image}
//                   alt={item.name}
//                   className="w-full h-full object-cover"
//                   onError={(e) => {
//                     e.target.src = 'https://via.placeholder.com/400x400?text=' + item.name;
//                   }}
//                 />
//               </div>
//               <div className="p-4">
//                 <h3 className="text-base font-semibold text-gray-800 mb-3">{item.name}</h3>
//                 <div className="flex justify-start items-center">
//                   <span className="bg-yellow-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
//                     {item.price.toFixed(1)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Menu;











import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { menuAPI } from '../../services/api';
import { useToast } from '../../components/common/ToastProvider.jsx';

const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showToast } = useToast();

  const loadMenuItems = useCallback(async () => {
    try {
      setLoading(true);
      // For owner view, fetch all items for this restaurant (including Out of Stock)
      const items = await menuAPI.getRestaurantMenuItems();
      // Transform backend data to match frontend format
      const transformedItems = items.map(item => ({
        id: item._id,
        name: item.name,
        price: item.price,
        description: item.description || '',
        tags: item.tags || '',
        image: item.image ? (item.image.startsWith('http') ? item.image : `http://localhost:7000${item.image}`) : '',
        availability: item.isAvailable ? 'Available' : 'Unavailable'
      }));
      setMenuItems(transformedItems);
      setError(null);
    } catch (err) {
      console.error('Error loading menu items:', err);
      setError('Failed to load menu items. Please try again.');
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload menu items whenever the component mounts or location changes
  useEffect(() => {
    // Always reload when component mounts or route changes
    // This includes query params which change when navigating from add-food
    loadMenuItems();
  }, [location.pathname, location.search, location.key, loadMenuItems]); // Reload on any location change

  const filteredItems = menuItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFoodClick = (id) => {
    navigate(`/owner/update-food/${id}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="flex justify-center items-center mb-8 p-6 space-x-4">
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
        <button
          onClick={() => navigate('/owner/add-food')}
          className="bg-yellow-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-md"
        >
          Add Food
        </button>
      </div>

      {loading && (
        <div className="flex justify-center items-center p-8">
          <p className="text-gray-600">Loading menu items...</p>
        </div>
      )}

      {error && (
        <div className="flex justify-center items-center p-8">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="px-6 pb-6">
          {filteredItems.length === 0 ? (
            <div className="flex justify-center items-center p-8">
              <p className="text-gray-600">No menu items found. Add your first item!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleFoodClick(item.id)}
                  className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition transform hover:scale-105"
                >
                  <div className="w-full h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={item.image || `https://via.placeholder.com/400x400?text=${encodeURIComponent(item.name)}`}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/400x400?text=${encodeURIComponent(item.name)}`;
                      }}
                    />
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="text-base font-semibold text-gray-800">{item.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="bg-yellow-400 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        ₹{item.price.toFixed(1)}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.availability === 'Available'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {item.availability === 'Available' ? 'Available' : 'Out of Stock'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFoodClick(item.id);
                        }}
                        className="flex-1 py-2 text-xs font-semibold rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={async (e) => {
                          e.stopPropagation();
                          try {
                            await menuAPI.deleteMenuItem(item.id);
                            setMenuItems(prev => prev.filter(it => it.id !== item.id));
                            showToast('Menu item deleted successfully!', 'success');
                          } catch (err) {
                            console.error('Failed to delete menu item', err);
                            showToast(err.message || 'Failed to delete menu item. Please try again.', 'error');
                          }
                        }}
                        className="flex-1 py-2 text-xs font-semibold rounded-md bg-red-500 text-white hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Menu;








