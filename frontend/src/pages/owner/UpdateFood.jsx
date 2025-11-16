// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';

// const UpdateFood = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     price: '',
//     tags: '',
//     availability: 'Available',
//   });

//   // Sample food data - in a real app, this would come from an API
//   const foodData = {
//     1: { name: 'Chicken masala', description: 'A flavorful dish of chicken pieces in a rich, spicy masala gravy', price: 150.0, tags: '#Nonveg, #Chicken, #Curry' },
//     2: { name: 'Butter chicken masala', description: 'Creamy and delicious butter chicken in a rich tomato-based gravy', price: 150.0, tags: '#Nonveg, #Chicken, #Curry'},
//     3: { name: 'Egg biryani', description: 'A flavorful dish of hard-boiled eggs, fragrant basmati rice, and aromatic spices', price: 150.0, tags: '#Nonveg, #Egg, #rice'},
//     4: { name: 'Egg Curry', description: 'Delicious hard-boiled eggs in a spicy curry sauce', price: 100.0, tags: '#Nonveg, #Egg, #Curry' },
//     5: { name: 'Egg masala', description: 'Sliced boiled eggs in a rich masala gravy', price: 100.0, tags: '#Nonveg, #Egg, #Curry'},
//     6: { name: 'Chilli Chicken', description: 'Spicy chicken stir-fried with bell peppers and onions', price: 150.0, tags: '#Nonveg, #Chicken, #Spicy' },
//     7: { name: 'Chicken lollipop', description: 'Crispy fried chicken wings with aromatic spices', price: 200.0, tags: '#Nonveg, #Chicken, #Appetizer'},
//     8: { name: 'Butter Naan', description: 'Soft and buttery Indian flatbread', price: 250.0, tags: '#Veg, #Bread, #Side' },
//     9: { name: 'Lucknow Biryani', description: 'Aromatic biryani with tender chicken and fragrant rice', price: 240.0, tags: '#Nonveg, #Chicken, #rice' },
//     10: { name: 'Donne biryani', description: 'Traditional biryani served in a banana leaf bowl', price: 199.0, tags: '#Nonveg, #Chicken, #rice'},
//   };

//   useEffect(() => {
//     // Load food item data
//     const item = foodData[id] || foodData[3]; // Default to Egg biryani if not found
//     if (item) {
//       setFormData({
//         name: item.name,
//         description: item.description,
//         price: item.price.toString(),
//         tags: item.tags,
//         availability: 'Available',
//       });
//     }
//   }, [id]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission - in a real app, this would make an API call
//     console.log('Updating food item:', formData);
//     alert('Food item updated successfully!');
//     navigate('/menu');
//   };

//   const currentFood = foodData[id] || foodData[3] || { name: 'Egg biryani', description: 'A flavorful dish of hard-boiled eggs, fragrant basmati rice, and aromatic spices', price: 150.0, tags: '#Nonveg, #Egg, #rice' };

//   return (
//     <div className="min-h-screen bg-white">
//       <div className="container mx-auto max-w-6xl p-6">
//         <div className="flex flex-col md:flex-row gap-8">
//           {/* Left Side - Food Image */}
//           <div className="flex-1">
//             <div className="w-full h-[500px] bg-gray-200 rounded-lg overflow-hidden shadow-xl">
//               <img
//                 src={currentFood?.image || ''}
//                 alt={formData.name}
//                 className="w-full h-full object-cover"
//                 onError={(e) => {
//                   e.target.src = 'https://via.placeholder.com/600x600?text=' + formData.name;
//                 }}
//               />
//             </div>
//           </div>

//           {/* Right Side - Form */}
//           <div className="flex-1">
//             <div className="bg-white rounded-xl shadow-xl p-8 h-fit">
//               <h2 className="text-4xl font-bold text-orange-500 mb-8">Update Your Food</h2>
              
//               <form onSubmit={handleSubmit}>
//                 <div className="mb-4">
//                   <input
//                     type="text"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//                     placeholder="Food Name"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <textarea
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     rows="3"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//                     placeholder="Description"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <input
//                     type="number"
//                     name="price"
//                     value={formData.price}
//                     onChange={handleChange}
//                     step="0.1"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//                     placeholder="Price"
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <input
//                     type="text"
//                     name="tags"
//                     value={formData.tags}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
//                     placeholder="Tags (e.g., #Nonveg, #Egg, #rice)"
//                   />
//                 </div>

//                 <div className="mb-8">
//                   <label className="block text-gray-700 font-semibold mb-3 text-lg">Availability :</label>
//                   <select
//                     name="availability"
//                     value={formData.availability}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 appearance-none bg-white cursor-pointer"
//                   >
//                     <option value="Available">Available</option>
//                     <option value="Unavailable">Unavailable</option>
//                   </select>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition shadow-lg"
//                 >
//                   Update
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UpdateFood;




import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { menuAPI } from '../../services/api';
import { useToast } from '../../components/common/ToastProvider.jsx';

const UpdateFood = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    tags: '',
    image: '',
    availability: 'Available',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const { showToast } = useToast();

  // Fetch menu item data from API (owner-specific, by id)
  useEffect(() => {
    const loadMenuItem = async () => {
      try {
        setLoadingData(true);
        // Get this owner's menu item by ID
        const item = await menuAPI.getMenuItemById(id);

        if (item) {
          setFormData({
            name: item.name || '',
            description: item.description || '',
            price: item.price?.toString() || '',
            tags: item.tags || '',
            image: item.image || '',
            availability: item.isAvailable ? 'Available' : 'Out of Stock',
          });

          // Set image preview
          if (item.image) {
            const imageUrl = item.image.startsWith('http')
              ? item.image
              : `http://localhost:7000${item.image}`;
            setImagePreview(imageUrl);
          }
        }
      } catch (err) {
        console.error('Error loading menu item:', err);
        showToast('Failed to load menu item data.', 'error');
      } finally {
        setLoadingData(false);
      }
    };

    if (id) {
      loadMenuItem();
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      // Clear URL input if file is selected
      setFormData({ ...formData, image: '' });
    }
  };

  const handleImageUrlChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.value,
    });
    // Clear file if URL is entered
    if (e.target.value) {
      setImageFile(null);
      setImagePreview(e.target.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      showToast('Please enter a food name.', 'warning');
      return;
    }
    
    const parsedPrice = parseFloat(formData.price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      showToast('Please enter a valid price.', 'warning');
      return;
    }

    try {
      setLoading(true);
      
      const updateData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parsedPrice,
        tags: formData.tags.trim(),
        availability: formData.availability,
        image: formData.image.trim(),
        imageFile: imageFile,
      };

      await menuAPI.updateMenuItem(id, updateData);
      showToast('Food item updated successfully!', 'success');
      // Navigate with timestamp to force menu refresh
      navigate(`/owner/menu?refresh=${Date.now()}`, { replace: false });
    } catch (err) {
      console.error('Failed to update food item', err);
      showToast(err.message || 'Failed to update food item. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await menuAPI.deleteMenuItem(id);
      showToast('Food item deleted successfully!', 'success');
      // Navigate to menu after deletion
      navigate(`/owner/menu?refresh=${Date.now()}`, { replace: false });
    } catch (err) {
      console.error('Failed to delete food item', err);
      showToast(err.message || 'Failed to delete food item. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white relative">
      <div className="container mx-auto max-w-6xl p-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Side - Food Image */}
          <div className="flex-1">
            <div className="w-full h-[500px] bg-gray-200 rounded-lg overflow-hidden shadow-xl flex items-center justify-center">
              {loadingData ? (
                <span className="text-gray-500">Loading...</span>
              ) : imagePreview ? (
                <img
                  src={imagePreview}
                  alt={formData.name || 'Preview'}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x600?text=' + (formData.name || 'Preview');
                  }}
                />
              ) : (
                <span className="text-gray-500">No image available</span>
              )}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-xl p-8 h-fit">
              <h2 className="text-4xl font-bold text-orange-500 mb-8">Update Your Food</h2>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Food Name"
                  />
                </div>

                <div className="mb-4">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Description"
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Price"
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Tags (e.g., #Nonveg, #Egg, #rice)"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">Update Image (Upload):</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">Or Image URL:</label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleImageUrlChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Image URL (optional)"
                  />
                </div>

                <div className="mb-8">
                  <label className="block text-gray-700 font-semibold mb-3 text-lg">Availability :</label>
                  <select
                    name="availability"
                    value={formData.availability}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 appearance-none bg-white cursor-pointer"
                  >
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={loading || loadingData}
                    className="flex-1 bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Updating...' : 'Update'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading || loadingData}
                    className="flex-1 bg-red-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-red-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateFood;
