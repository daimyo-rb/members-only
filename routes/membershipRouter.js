const { Router } = require('express');
const membershipController = require('../controllers/membershipController');

const membershipRouter = Router();

membershipRouter.get('/', membershipController.getMembership);
membershipRouter.post('/', membershipController.postMembership);

module.exports = membershipRouter;