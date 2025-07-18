const express = require('express');
const { getUsers, createUser } = require('../controller/userController.js');

const router = express.Router();

router.get('/', getUsers);
router.post('/', createUser);

module.exports = router;