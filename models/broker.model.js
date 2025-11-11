const mongoose = require('mongoose');

const brokerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
        required: true
    },
    referralCode: { type: String, required: true },
    commission: { type: Number, required: true, default: 100 },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Broker', brokerSchema);
