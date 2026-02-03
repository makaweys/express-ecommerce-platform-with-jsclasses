const request = require('supertest');
const express = require('express');
const ShopRoutes = require('../../routes/ShopRoutes');

describe('ShopRoutes', () => {
	let app;

	beforeEach(() => {
		app = express();
		app.use('/shop', new ShopRoutes().getRouter());
	});

	it('GET /shop should return Shop Home', async () => {
		const response = await request(app).get('/shop');
		expect(response.status).toBe(200);
		expect(response.text).toBe('Shop Home');
	});
});
