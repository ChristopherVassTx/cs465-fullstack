const mongoose = require('./db');
const fs = require('fs');

// Read seed data from JSON file
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// Import Trip model
const Trip = require('./travlr');

const seedDB = async () => {
    // Delete any existing records, then insert seed data
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

seedDB().then(async () => {
    await mongoose.connection.close();
    console.log('Database seeded and connection closed.');
    process.exit(0);
});