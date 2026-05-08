
const mongoose = require('mongoose');

const dbURI = 'mongodb://127.0.0.1:27017/apollotest';

mongoose.connect(dbURI, 
  { useNewUrlParser: true, 
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 800000, // Increase to 20 seconds
  })
  .then(() => console.log('db connected successfully..'))
  .catch(err => console.error('Error connecting to database:', err));

module.exports = mongoose.connection;
