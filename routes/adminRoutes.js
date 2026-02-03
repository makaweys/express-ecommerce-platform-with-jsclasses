const express = require('express');
const AdminController = require('../controllers/AdminController');
const ProductService = require('../services/ProductService');

class AdminRoutes {
	constructor() {
		this.router = express.Router();

		// Request-scoped middleware
		this.router.use((req, res, next) => {
			const productService = new ProductService(); // new instance per request
			req.adminController = new AdminController(productService);
			next();
		});

		// Routes using request-scoped controller
		this.router.get('/', (req, res) => req.adminController.getAdminHome(req, res));
		this.router.get('/add-product', (req, res) => req.adminController.addProductForm(req, res));
		this.router.post('/create-product', (req, res) =>
			req.adminController.createProduct(req, res)
		);
	}

	getRouter() {
		return this.router;
	}
}

module.exports = AdminRoutes;
