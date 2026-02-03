const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

class AdminController {
	constructor(productService) {
		this.productService = productService;
	}

	getAdminHome = asyncHandler(async (req, res) => {
		res.send('Admin Home');
	});

	addProductForm = asyncHandler(async (req, res) => {
		res.send(
			'<form action="/admin/create-product" method="POST">' +
				'<input type="text" name="title">' +
				'<button type="submit">Add Product</button>' +
				'</form>'
		);
	});

	createProduct = asyncHandler(async (req, res) => {
		await this.productService.create(req.body);
		res.send('Product Added');
	});
}

module.exports = AdminController;
