const express = require('express');
const router = express.Router();

const basoController = require('../controller/basoController');
const userController = require('../controller/userController');
const auth = require('../middleware/auth');

/* ===================== BASO ===================== */
router.get('/', auth, basoController.tampilData);
router.post('/', auth, basoController.createData);
router.put('/:id', auth, basoController.updateData);
router.delete('/:id', auth, basoController.deleteData);

/* ===================== USER ===================== */
router.get('/user', auth, userController.tampilData);
router.post('/user', auth, userController.createData);
router.put('/user/:id', auth, userController.updateData);
router.delete('/user/:id', auth, userController.deleteData);

/* ===================== AUTH ===================== */
router.post('/register', userController.register);

router.get('/:id', auth, basoController.getByID);
router.get('/user/:id', auth, userController.getByID);

module.exports = router;
router.js