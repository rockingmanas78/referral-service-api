const { default: mongoose } = require('mongoose');
const Broker = require('../models/broker.model');
const Incentive = require("../models/incentive.model")

function generateHexadecimal() {
    const hex = (Math.random() * 0xffffffff).toString(16).substring(2, 10).toUpperCase();
    return hex.padStart(8, '0');
  }
async function createReferral() {
    let isUnique = false;
    let hex;
    
    while (!isUnique) {
      hex = generateHexadecimal();
      const existingCode = await Broker.findOne({ referralCode: hex });
      
      if (!existingCode) {
        isUnique = true;
      }
    }
    
    return hex;
}


exports.createBroker = async (req, res) => {
  try {
    let checkUser = await Broker.findOne({ email: req.body.email });
    if (checkUser) {
      return res.status(400).json({ message: 'Broker already exists' });
    }

    const referralCode = await createReferral();
    
    const newBroker = await Broker.create({...req.body, referralCode});
    res.status(201).json(newBroker);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getTotalIncentive = async (req, res) => {
    try {
        const brokerId = req.params.id;
        let totalIncentive = 0;
        const result = await Incentive.aggregate([
            {
              $match: {
                brokerId: new mongoose.Types.ObjectId(brokerId) // Corrected to use 'new' keyword
              }
            },
            {
              $group: {
                _id: '$brokerId', // Group by brokerId
                totalIncentive: { $sum: '$value' } // Sum the 'value' field of all matching documents
              }
            }
          ]);
        if (result.length > 0) {
        totalIncentive = result[0].totalIncentive;
        }
        res.status(200).json(totalIncentive);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
