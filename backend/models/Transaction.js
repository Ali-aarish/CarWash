// Transaction model — Demo
// Example shape of a payment/transaction for a won auction.

const TransactionSchema = {
  id: "Number — unique id",
  auctionId: "Number — auction that was won",
  buyerId: "Number — buyer paying for the vehicle",
  amount: "Number — final amount in SAR",
  status: "String — pending / paid / completed",
};

module.exports = TransactionSchema;
