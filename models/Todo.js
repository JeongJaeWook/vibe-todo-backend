const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    task: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: ['대기', '진행중', '완료', '미뤄짐'],
        default: '대기'
    },
    statusHistory: [{
        from: String,
        to: String,
        updatedAt: { type: Date, default: Date.now }
    }]
}, {
    timestamps: true
});

module.exports = mongoose.model('Todo', todoSchema);
