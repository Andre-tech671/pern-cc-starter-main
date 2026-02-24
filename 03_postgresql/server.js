import express from "express";
import { db } from "./db.js";        // import your db connection
import { cars } from "./schema.js";  // import your cars table schema

const app = express();
const PORT = 3000;
const router = express.Router();

app.use(express.json());

// GET all cars
router.get("/cars", async (req, res) => {
  try {
    const allCars = await db.select().from(cars);
    res.json(allCars);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cars", message: err.message });
  }
});

// POST new car
router.post("/cars", async (req, res) => {
  const { make, model, year, price } = req.body;
  if (!make || !model || !year || !price) {
    return res.status(400).json({ error: "Please provide make, model, year, and price" });
  }

  try {
    const [newCar] = await db.insert(cars).values({ make, model, year, price }).returning();
    res.status(201).json(newCar);
  } catch (err) {
    res.status(500).json({ error: "Failed to add car", message: err.message });
  }
});

// GET car by ID
router.get("/cars/:id", async (req, res) => {
  const carId = parseInt(req.params.id);
  try {
    const [car] = await db.select().from(cars).where(cars.id.eq(carId));
    if (!car) return res.status(404).json({ error: "Car not found" });
    res.json(car);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch car", message: err.message });
  }
});

// POST login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // For demo purposes, hardcode a user
  if (username === "admin" && password === "1234") {
    return res.json({ success: true, token: "demo-token-123" });
  } else {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
});

app.use("/api/v1", router);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});