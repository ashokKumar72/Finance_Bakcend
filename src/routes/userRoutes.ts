import { Router } from 'express';

const router = Router();

// GET - Profile fetch karna
router.get('/profile', (req, res) => {
    res.json({
        success: true,
        message: 'Profile fetched successfully',
        data: {
            name: 'Ashok Kumar',
            email: 'ashok@example.com',
            role: 'user'
        }
    });
});

// POST - Profile create/update karna
router.post('/profile', (req, res) => {
    const userData = req.body;
    
    res.json({
        success: true,
        message: 'Profile created/updated successfully',
        data: userData
    });
});

// PUT - Profile update karna
router.put('/profile', (req, res) => {
    const updatedData = req.body;
    
    res.json({
        success: true,
        message: 'Profile updated successfully',
        data: updatedData
    });
});

// DELETE - Profile delete karna
router.delete('/profile', (req, res) => {
    res.json({
        success: true,
        message: 'Profile deleted successfully'
    });
});

// GET - All users list (admin ke liye)
router.get('/all', (req, res) => {
    res.json({
        success: true,
        message: 'All users list',
        users: [
            { id: 1, name: 'User 1', email: 'user1@example.com' },
            { id: 2, name: 'User 2', email: 'user2@example.com' }
        ]
    });
});

export default router;