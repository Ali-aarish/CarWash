// Inspection model — Demo
// Example shape of a vehicle inspection report.

const InspectionSchema = {
  id: "Number — unique id",
  listingId: "Number — listing that was inspected",
  result: "String — pass / fail / conditional",
  notes: "String — inspector remarks",
};

module.exports = InspectionSchema;
