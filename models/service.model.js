const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true},
    brokerage: { type: Number, required: true},
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client'
    },
    slug: { type: String }
},{
    timestamps: true,
});

module.exports = mongoose.model('Service', serviceSchema);