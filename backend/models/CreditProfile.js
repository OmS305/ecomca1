import mongoose from 'mongoose';

const creditProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  creditLimit: {
    type: Number,
    default: 100000
  },
  availableCredit: {
    type: Number,
    default: 100000
  },
  usedCredit: {
    type: Number,
    default: 0
  },
  creditScore: {
    type: Number,
    min: 300,
    max: 900,
    default: 650
  },
  paymentHistory: [{
    amount: Number,
    dueDate: Date,
    paidDate: Date,
    status: {
      type: String,
      enum: ['on-time', 'late', 'missed']
    }
  }],
  nextDueDate: Date,
  nextDueAmount: Number,
  latePaymentCount: {
    type: Number,
    default: 0
  },
  onTimePaymentCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate credit score based on payment history
creditProfileSchema.methods.updateCreditScore = function() {
  const totalPayments = this.onTimePaymentCount + this.latePaymentCount;
  if (totalPayments === 0) return;
  
  const onTimeRatio = this.onTimePaymentCount / totalPayments;
  const baseScore = 650;
  const maxBonus = 250;
  
  this.creditScore = Math.round(baseScore + (onTimeRatio * maxBonus));
  
  // Adjust credit limit based on score
  if (this.creditScore >= 800) {
    this.creditLimit = Math.min(this.creditLimit * 1.2, 500000);
  } else if (this.creditScore < 500 && this.latePaymentCount > 3) {
    this.creditLimit = Math.max(this.creditLimit * 0.8, 50000);
  }
  
  this.availableCredit = this.creditLimit - this.usedCredit;
};

export default mongoose.model('CreditProfile', creditProfileSchema);
