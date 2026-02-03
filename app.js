const express = require('express');
const bodyParser = require('body-parser');
const AdminRoutes = require('./routes/AdminRoutes');
const ShopRoutes = require('./routes/ShopRoutes');

class Server {
	constructor() {
		this.app = express();
		this.app.use(bodyParser.urlencoded({ extended: false }));
		this.app.use(bodyParser.json()); // optional: handle JSON payloads

		// Serve static files
		this.app.use(express.static('public'));

		// Mount admin routes
		this.app.use('/admin', new AdminRoutes().getRouter());
		this.app.use('/shop', new ShopRoutes().getRouter());

		// Global error handler
		this.app.use((err, req, res, next) => {
			console.error(err);
			res.status(500).send('Something went wrong!');
		});
	}

	start() {
		this.app.listen(3000, () => console.log('Server started on port 3000'));
	}
}

// Start the server
new Server().start();
