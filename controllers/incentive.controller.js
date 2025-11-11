const Broker = require('../models/broker.model');
const Incentive = require('../models/incentive.model');
const Service = require('../models/service.model');

exports.createIncentive = async (req, res) => {
  try {
    //calculate value
    const { serviceId, brokerId } = req.body;
    const service = await Service.findById(serviceId);
    const broker = await Broker.findById(brokerId);
    const incentiveValue = service.price * service.brokerage * broker.commission * 0.0001;
    const newIncentive = await Incentive.create({...req.body, value: incentiveValue, sale: service.price });
    res.status(201).json(newIncentive);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
