class ProductService {
	async create(product) {
		console.log('Saving product:', product);
		// Simulate async operation (e.g., DB save)
		return Promise.resolve(product);
	}
}

module.exports = ProductService;
