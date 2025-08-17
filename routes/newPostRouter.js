const { isAuth } = require('../middleware/authMiddleware');
const { Router } = require('express');
const newPostController = require('../controllers/newPostController');

const newPostRouter = Router();

newPostRouter.get('/', isAuth, newPostController.getNewPost);
newPostRouter.post('/', isAuth, newPostController.postNewPost);

module.exports = newPostRouter;