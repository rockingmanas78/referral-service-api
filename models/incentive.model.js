const mongoose = require('mongoose');

const incentiveSchema = new mongoose.Schema({
    description: { type: String, required: true },
    value: { type: Number, required: true },
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    brokerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Broker'
    },
    orderId: {
        type: String,
    },
    sale: { type: Number, required: true },
    // other fields as necessary orderId optional
},{
    timestamps: true,
});

module.exports = mongoose.model('Incentive', incentiveSchema);
