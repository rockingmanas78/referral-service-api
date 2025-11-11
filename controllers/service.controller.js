const Service = require('../models/service.model');

exports.createService = async (req, res) => {
  try {
    //check if same name already exists with the client
    const newService = await Service.create(req.body);
    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
