const { default: mongoose } = require('mongoose');
const Client = require('../models/client.model');
const Incentive = require('../models/incentive.model');

exports.createClient = async (req, res) => {
  try {
    let checkUser = await Client.findOne({ email: req.body.email });
    if (checkUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    const newClient = await Client.create(req.body);
    res.status(201).json(newClient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
 exports.getTotalSales = async (req, res) => {
    try {
        const clientId = req.params.id;
        let data = { totalSales: 0, totalBrokerage: 0};
        const result = await Incentive.aggregate([
            {
              $match: {
                clientId: new mongoose.Types.ObjectId(clientId)
              }
            },
            {
              $group: {
                _id: null,
                totalSales: { $sum: "$sale" },
                totalBrokerage: { $sum: "$value" } 
              }
            }
          ]);

        if (result.length > 0) {
            data.totalSales = result[0].totalSales;
            data.totalBrokerage = result[0].totalBrokerage;
        }
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
 }