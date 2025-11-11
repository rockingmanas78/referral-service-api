const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String },
    phone: { type: Number },
    name: { type: String, required: true },
    bussiness: { type: String, required: true },
    website: { type: String },
    slug: { type: String },
},{
    timestamps: true,
});

module.exports = mongoose.model('Client', clientSchema);