import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { menuAPI } from '../../services/api';
import { useToast } from '../../components/common/ToastProvider.jsx';

const AddFood = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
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
    const parsedPrice = parseFloat(formData.price);
    
    if (!formData.name.trim()) {
      showToast('Please enter a food name.', 'warning');
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      showToast('Please enter a valid price.', 'warning');
      return;
    }

    try {
      setLoading(true);
      
      const submitData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: parsedPrice,
        tags: formData.tags.trim(),
        availability: formData.availability,
        image: formData.image.trim(),
        imageFile: imageFile,
      };

      await menuAPI.addMenuItem(submitData);
      showToast('Food item added successfully!', 'success');
      // Navigate with timestamp to force refresh
      navigate(`/menu?refresh=${Date.now()}`, { replace: false });
    } catch (err) {
      console.error('Failed to save food item', err);
      showToast(err.message || 'Failed to save food item. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto max-w-6xl p-6">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <div className="w-full h-[500px] bg-gray-200 rounded-lg overflow-hidden shadow-xl flex items-center justify-center">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt={formData.name || 'Preview'}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/600x600?text=' + (formData.name || 'Preview');
                  }}
                />
              ) : (
                <span className="text-gray-500">Image preview will appear here</span>
              )}
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-xl p-8 h-fit">
              <h2 className="text-4xl font-bold text-orange-500 mb-8">Add New Food</h2>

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
                    placeholder="Tags (e.g., #Veg, #Curry, #rice)"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">Image Upload:</label>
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
                    <option value="Unavailable">Unavailable</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-orange-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Adding...' : 'Add Food'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFood;


