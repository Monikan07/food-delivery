const MenuItem = require('../models/MenuItem');

// --- 1. Add/Create Food Item (CRUD - Create) ---
exports.addMenuItem = async (req, res) => {
    // The Restaurant Owner's ID is available via the token payload
    const restaurantOwnerId = req.user.userId; 
    
    // De-structure the fields sent from the frontend (guard against undefined body)
    const { name, description, price, tags, image, isAvailable } = req.body || {}; 

    try {
        // Basic validation
        if (!name || typeof name !== 'string') {
            return res.status(400).json({ msg: 'Name is required for the menu item.' });
        }
        if (price === undefined || price === null || isNaN(Number(price))) {
            return res.status(400).json({ msg: 'Valid price is required for the menu item.' });
        }

        // Create the new menu item linked to the logged-in owner
        const newItem = new MenuItem({
            restaurantId: restaurantOwnerId, // Link to the Owner/Restaurant
            name,
            description,
            price,
            tags: typeof tags === 'string'
                ? tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0)
                : [], // Assuming tags are comma-separated
            image,
            isAvailable: isAvailable || true
        });

        const savedItem = await newItem.save();
        
        // Success response
        res.status(201).json(savedItem);

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error while adding menu item.' });
    }
};

// --- 2. Get All Menu Items by Restaurant (CRUD - Read, owner only) ---
exports.getRestaurantMenuItems = async (req, res) => {
    // Auth Middleware ensures req.user.role === 'restaurantOwner'
    const restaurantId = req.user.userId;

    try {
        // In addMenuItem we stored restaurantId: restaurantOwnerId
        const menuItems = await MenuItem.find({ restaurantId }).sort({ name: 1 });
        res.json(menuItems);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error while fetching restaurant menu items.' });
    }
};

// --- 2b. Get Public Menu Items (no auth, for customers) ---
exports.getPublicMenuItems = async (req, res) => {
    try {
        const menuItems = await MenuItem.find({ isAvailable: true }).sort({ name: 1 });
        res.json(menuItems);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error while fetching menu item.' });
    }
};

// --- 3. Get Single Menu Item by ID (CRUD - Read) ---
exports.getMenuItemById = async (req, res) => {
    // Auth Middleware ensures req.user.role === 'restaurantOwner'
    const restaurantId = req.user.userId;
    const itemId = req.params.id;

    try {
        const item = await MenuItem.findOne({ _id: itemId, restaurantId });

        if (!item) {
            return res.status(404).json({ msg: 'Menu item not found or unauthorized' });
        }
        res.json(item);
    } catch (err) {
        res.status(500).json({ msg: 'Server error while fetching menu item.' });
    }
};


// --- 4. Update Food Item Details (CRUD - Update) ---
exports.updateMenuItem = async (req, res) => {
    // Auth Middleware ensures req.user.role === 'restaurantOwner'
    const restaurantId = req.user.userId;
    const itemId = req.params.id;
    const updates = req.body; // Contains name, description, price, etc.

    try {
        const item = await MenuItem.findOneAndUpdate(
            // Find by both ID and restaurantId to ensure the owner can only update their own items
            { _id: itemId, restaurantId },
            { $set: updates },
            { new: true, runValidators: true } // Return the updated document and run Mongoose validation
        );

        if (!item) return res.status(404).json({ msg: 'Menu item not found or unauthorized' });

        res.json(item);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ msg: err.message });
        }
        res.status(500).json({ msg: 'Server error while updating menu item.' });
    }
};

// --- 5. Update Food Availability (Status) (Existing, with minor improvement) ---
exports.updateAvailability = async (req, res) => {
    // Auth Middleware ensures req.user.role === 'restaurantOwner'
    const { isAvailable } = req.body;
    const restaurantId = req.user.userId; 

    try {
        const item = await MenuItem.findOneAndUpdate(
            // Ensure only the correct owner can update the item
            { _id: req.params.id, restaurantId: restaurantId },
            { isAvailable },
            { new: true }
        );
        
        if (!item) return res.status(404).json({ msg: 'Menu item not found or unauthorized' });

        res.json(item);
    } catch (err) {
        res.status(500).json({ msg: 'Server error while updating menu item availability.' });
    }
};

// --- 6. Delete Food Item (CRUD - Delete) ---
exports.deleteMenuItem = async (req, res) => {
    // Auth Middleware ensures req.user.role === 'restaurantOwner'
    const restaurantId = req.user.userId;
    const itemId = req.params.id;
    
    try {
        const item = await MenuItem.findOneAndDelete({ _id: itemId, restaurantId });

        if (!item) return res.status(404).json({ msg: 'Menu item not found or unauthorized' });

        res.json({ msg: 'Menu item removed successfully' });
    } catch (err) {
        res.status(500).json({ msg: 'Server error while deleting menu item.' });
    }
};