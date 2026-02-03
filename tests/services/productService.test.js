const ProductService = require('../../services/ProductService');

describe('ProductService', () => {
	let service;

	beforeEach(() => {
		service = new ProductService();
	});

	it('should create a product', async () => {
		const product = { title: 'New Product' };
		const result = await service.create(product);

		expect(result).toEqual(product);
	});
});
