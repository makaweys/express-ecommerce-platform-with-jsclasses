const AdminController = require('../../controllers/AdminController');

describe('AdminController', () => {
	let controller;
	const mockService = { create: jest.fn() };

	beforeEach(() => {
		// create a fresh controller for each test
		controller = new AdminController(mockService);
	});

	afterEach(() => {
		jest.clearAllMocks(); // reset mocks after each test
	});

	it('should return Admin Home', async () => {
		const req = {};
		const res = { send: jest.fn() };

		await controller.getAdminHome(req, res);

		expect(res.send).toHaveBeenCalledWith('Admin Home');
	});

	it('should return Add Product form', async () => {
		const req = {};
		const res = { send: jest.fn() };

		await controller.addProductForm(req, res);

		expect(res.send).toHaveBeenCalledWith(
			'<form action="/create-product" method="POST">' +
				'<input type="text" name="title">' +
				'<button type="submit">Add Product</button>' +
				'</form>'
		);
	});

	it('should call ProductService.create when creating a product', async () => {
		const req = { body: { title: 'Test Product' } };
		const res = { send: jest.fn() };

		await controller.createProduct(req, res);

		expect(mockService.create).toHaveBeenCalledWith(req.body);
		expect(res.send).toHaveBeenCalledWith('Product Added');
	});
});
