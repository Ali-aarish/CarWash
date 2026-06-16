// Listing model — Demo
// Example shape of a vehicle listing put up for auction.

const ListingSchema = {
  id: "Number — unique id",
  title: "String — display title (e.g. Toyota Camry 2022)",
  make: "String — manufacturer",
  model: "String — model name",
  year: "Number — model year",
  startPrice: "Number — opening price in SAR",
  sellerId: "Number — user who listed the vehicle",
  status: "String — draft / active / sold",
};

module.exports = ListingSchema;
