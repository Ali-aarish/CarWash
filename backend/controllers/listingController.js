// Listing controller — Demo (in-memory sample data)

let listings = [
  { id: 1, title: "Toyota Camry 2022", make: "Toyota", model: "Camry", year: 2022, startPrice: 75000, sellerId: 2, status: "active" },
  { id: 2, title: "Hyundai Sonata 2021", make: "Hyundai", model: "Sonata", year: 2021, startPrice: 60000, sellerId: 2, status: "active" },
  { id: 3, title: "Nissan Patrol 2023", make: "Nissan", model: "Patrol", year: 2023, startPrice: 180000, sellerId: 3, status: "active" },
];

// GET /api/listings
exports.getListings = (req, res) => {
  res.json(listings);
};

// GET /api/listings/:id
exports.getListing = (req, res) => {
  const listing = listings.find((l) => l.id === Number(req.params.id));
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  res.json(listing);
};

// POST /api/listings  { title, make, model, year, startPrice, sellerId }
exports.addListing = (req, res) => {
  const { title, make, model, year, startPrice, sellerId } = req.body;
  const newListing = {
    id: listings.length + 1,
    title,
    make,
    model,
    year,
    startPrice, // opening price in SAR
    sellerId,
    status: "active", // draft → active → sold
  };
  listings.push(newListing);
  res.status(201).json(newListing);
};
