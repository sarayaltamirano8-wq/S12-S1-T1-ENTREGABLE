const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  createAdminUser
} = require('../controllers/userController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Rutas públicas
router.post('/register', registerUser);
router.post('/login', loginUser);

// Rutas protegidas (usuario autenticado)
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);

// Rutas protegidas (solo admin)
router.get('/', protect, admin, getUsers);
router.post('/admin', protect, admin, createAdminUser);
router.get('/:id', protect, admin, getUserById);
router.put('/:id', protect, admin, updateUser);
router.delete('/:id', protect, admin, deleteUser);

module.exports = router;