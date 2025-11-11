const clientModel = require("../models/client.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.signin = async (req, res) => {
    try {
      const user = await clientModel.findOne({ email: req.body.email });
  
      if(!user){
        return res.status(404).json({mssg: "Email Doesn't Exist! Please Sign Up"});
      }
  
      const doesPasswordMatch = req.body.password === user.password//await bcrypt.compare(req.body.password, user.password);
      if(!doesPasswordMatch) {
        return res.status(401).json({mssg: "Incorrect Password"});
      }
      const token = jwt.sign(
        {
            id: user._id.toString(),
            isClient: true
        },
        process.env.JWT_TOKEN
      );
      const { _id, name, email, phone } = user._doc;
  
      return res.status(200).json({ _id, name, email, phone, token });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: error.message });
    }
  }
