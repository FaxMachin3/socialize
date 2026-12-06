const mongoose = require('mongoose');
const config = require('./environment');

const db = config.mongoURI;

const connectDB = async () => {
    try {
        console.log('mongoose connection started');
        await mongoose.connect(db, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            useCreateIndex: true,
            useFindAndModify: false,
        });
        console.log('mongoose connection established');
    } catch (error) {
        console.error('Database connection failed');
        // exit process with failure
        process.exit(1);
    }
};

module.exports = connectDB;

