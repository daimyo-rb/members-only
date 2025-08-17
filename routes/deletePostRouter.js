const { isAdmin } = require('../middleware/authMiddleware');
const deletePostController = require('../controllers/deletePostController');
const { Router } = require('express');

const deletePostRouter = Router();

deletePostRouter.get('/:postId', isAdmin, deletePostController.getDeletePost);

module.exports = deletePostRouter;