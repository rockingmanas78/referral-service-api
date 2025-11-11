const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Client = require('./routes/client.route');
const Service = require('./routes/service.route');
const Broker = require('./routes/broker.route');
const Incentive = require('./routes/incentive.route');
const Auth = require('./routes/auth.route');

const app = express();
app.use(express.json()); // for parsing application/json


const MongoURI = process.env.MONGO_CONNECT_URL;
const mongoDBConnect = async () => {
  try {
    await mongoose.connect(MongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Database connection successful");
  } catch (error) {
    console.log("Error ============", error);
    process.exit(1);
  }
};

mongoDBConnect();

app.use('/auth', Auth)
app.use('/client', Client);
app.use('/service', Service);
app.use('/broker', Broker);
app.use('/incentive', Incentive);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
