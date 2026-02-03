const express = require('express');

class ShopRoutes {
	constructor() {
		this.router = express.Router();

		// Request-scoped controller (optional, for consistency)
		this.router.get('/', (req, res) => this.getShopHome(req, res));
	}

	getShopHome = (req, res) => {
		res.send('Shop Home');
	};

	getRouter() {
		return this.router;
	}
}

module.exports = ShopRoutes;
