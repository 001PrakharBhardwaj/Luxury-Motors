const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const fs = require('fs');

const app = express();

// Set Handlebars as the view engine
app.engine('handlebars', exphbs.engine({ defaultLayout: 'main', layoutsDir: 'views/layouts', partialsDir: 'views/partials' }));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Load data from JSON files
const vehicles = JSON.parse(fs.readFileSync(path.join(__dirname, 'vehicles.json')));
const services = JSON.parse(fs.readFileSync(path.join(__dirname, 'services.json')));

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Luxury Motors - Home', 
        description: 'Luxury Motors Homepage',
        featuredVehicles: vehicles.filter(v => v.featured),
        services
    });
});

app.get('/inventory', (req, res) => {
    res.render('inventory', {
        title: 'Luxury Motors - Inventory',
        description: 'Browse our premium collection of luxury vehicles.',
        vehicles
    });
});

app.get('/vehicle/:id', (req, res) => {
    const vehicle = vehicles.find(v => v.id === parseInt(req.params.id));
    if (!vehicle) {
        return res.status(404).send('Vehicle not found');
    }
    res.render('vehicle', {
        title: `${vehicle.brand} ${vehicle.model} | Luxury Motors`,
        description: `Details for ${vehicle.brand} ${vehicle.model}`,
        vehicle
    });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
