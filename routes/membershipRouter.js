const { isAuth } = require('../middleware/authMiddleware');
const { Router } = require('express');
const membershipController = require('../controllers/membershipController');

const membershipRouter = Router();

membershipRouter.get('/', isAuth, membershipController.getMembership);
membershipRouter.post('/', isAuth, membershipController.postMembership);

module.exports = membershipRouter;