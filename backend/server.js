require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");

const Admin = require("./models/Admin");
const Car = require("./models/Car");
const GalleryItem = require("./models/GalleryItem");
const Testimonial = require("./models/Testimonial");
const { uploadBufferAsWebp } = require("./utils/cloudinaryUpload");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const ADMIN_PASSWORD_HASH = (process.env.ADMIN_PASSWORD_HASH || "").trim();

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env");
}

app.use(cors());
app.use(express.json());

// Support cPanel Passenger subpath deployments (e.g. https://tweaki.pw/forvex)
const BASE_PATH = (process.env.BASE_PATH || "/forvex").replace(/\/+$/, "");
app.use((req, _res, next) => {
  if (BASE_PATH && req.url.startsWith(BASE_PATH)) {
    req.url = req.url.slice(BASE_PATH.length) || "/";
  }
  next();
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer memory storage so images are converted to WebP & uploaded to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
});

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  if (!token) {
    return res.status(401).json({ error: "Unauthorized. Please log in." });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Session expired. Please log in again." });
  }
}

async function seedDatabase() {
  // 1. Seed / sync admin account with bcrypt-hashed password from .env in MongoDB
  if (ADMIN_EMAIL && ADMIN_PASSWORD_HASH) {
    const existingAdmin = await Admin.findOne({ email: ADMIN_EMAIL });
    if (!existingAdmin) {
      await Admin.create({
        email: ADMIN_EMAIL,
        passwordHash: ADMIN_PASSWORD_HASH,
      });
      console.log(`Seeded admin user (${ADMIN_EMAIL}) in MongoDB`);
    } else if (existingAdmin.passwordHash !== ADMIN_PASSWORD_HASH) {
      existingAdmin.passwordHash = ADMIN_PASSWORD_HASH;
      await existingAdmin.save();
      console.log(`Synced admin password hash for ${ADMIN_EMAIL} in MongoDB`);
    }
  }

  // 2. Seed initial cars, gallery, and testimonials from db.json if collections are empty
  const seedFile = path.join(__dirname, "data", "db.json");
  if (!fs.existsSync(seedFile)) return;
  const seedData = JSON.parse(fs.readFileSync(seedFile, "utf8"));

  if ((await Car.countDocuments()) === 0 && Array.isArray(seedData.cars) && seedData.cars.length > 0) {
    const carsToInsert = seedData.cars.map(({ id: _id, ...rest }) => rest);
    await Car.insertMany(carsToInsert);
    console.log(`Seeded ${carsToInsert.length} cars into MongoDB`);
  }

  if ((await GalleryItem.countDocuments()) === 0 && Array.isArray(seedData.gallery) && seedData.gallery.length > 0) {
    const galleryToInsert = seedData.gallery.map(({ id: _id, ...rest }) => rest);
    await GalleryItem.insertMany(galleryToInsert);
    console.log(`Seeded ${galleryToInsert.length} gallery items into MongoDB`);
  }

  if ((await Testimonial.countDocuments()) === 0 && Array.isArray(seedData.testimonials) && seedData.testimonials.length > 0) {
    const testimonialsToInsert = seedData.testimonials.map(({ id: _id, ...rest }) => rest);
    await Testimonial.insertMany(testimonialsToInsert);
    console.log(`Seeded ${testimonialsToInsert.length} testimonials into MongoDB`);
  }
}

/* ── Root & Health ──────────────────────────────────── */
app.get("/", (_req, res) => {
  res.status(200).json({
    ok: true,
    service: "forvex-drives-backend",
    db: mongoose.connection.readyState === 1 ? "connected" : "connecting",
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: mongoose.connection.readyState === 1,
    service: "forvex-drives-backend",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

/* ── Admin Auth (MongoDB + bcryptjs + JWT) ──────────── */
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const admin = await Admin.findOne({ email: normalizedEmail });

    if (!admin) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(String(password || ""), admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign(
      { sub: admin._id.toString(), email: admin.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    return res.json({ ok: true, token, email: admin.email });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Login failed." });
  }
});

app.post("/api/admin/logout", (_req, res) => {
  res.json({ ok: true });
});

/* ── Car Collection ─────────────────────────────────── */
app.get("/api/cars", async (_req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/cars", requireAdmin, upload.array("images", 20), async (req, res) => {
  try {
    const files = req.files || [];
    const brand = (req.body.brand || "").trim();
    const model = (req.body.model || "").trim();
    const variant = (req.body.variant || "").trim();

    if (!brand || !model) {
      return res.status(400).json({ error: "Brand and Model are required." });
    }

    // Convert each image to WebP and upload to Cloudinary
    const uploadedResults = await Promise.all(
      files.map((file) => uploadBufferAsWebp(file.buffer, "forvex-drives/cars"))
    );
    const images = uploadedResults.map((r) => r.secure_url);

    const newCar = await Car.create({
      folder: "cloudinary",
      name: `${brand} ${model}${variant ? ` ${variant}` : ""}`.trim(),
      brand,
      model,
      variant,
      category: req.body.category || "SUV",
      transmission: req.body.transmission || "Automatic",
      colour: req.body.colour || "",
      fuel: req.body.fuel || "Diesel",
      year: Number(req.body.year) || new Date().getFullYear(),
      kmsDriven: req.body.kmsDriven || "",
      registration: req.body.registration || "",
      ownership: req.body.ownership || "1st",
      serviceHistory: req.body.serviceHistory || "Available",
      accidentOrReplacement: req.body.accidentOrReplacement || "Nil",
      expectedPrice: req.body.expectedPrice || "",
      priceNumeric:
        Number(String(req.body.expectedPrice || "").replace(/[^0-9]/g, "")) || 0,
      seats: Number(req.body.seats) || 5,
      badge: req.body.badge || "",
      images,
    });

    res.status(201).json(newCar);
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to add car." });
  }
});

app.put("/api/cars/:id", requireAdmin, upload.array("images", 20), async (req, res) => {
  try {
    const existing = await Car.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: "Car not found." });

    const files = req.files || [];
    const uploadedResults = await Promise.all(
      files.map((file) => uploadBufferAsWebp(file.buffer, "forvex-drives/cars"))
    );
    const newImages = uploadedResults.map((r) => r.secure_url);

    let keptImages = existing.images || [];
    if (req.body.existingImages !== undefined) {
      try {
        const parsed = JSON.parse(req.body.existingImages);
        if (Array.isArray(parsed)) keptImages = parsed;
      } catch {
        // Keep existing images if JSON parse fails
      }
    }

    const brand = (req.body.brand ?? existing.brand).trim();
    const model = (req.body.model ?? existing.model).trim();
    const variant = (req.body.variant ?? existing.variant).trim();

    if (!brand || !model) {
      return res.status(400).json({ error: "Brand and Model are required." });
    }

    const expectedPrice = req.body.expectedPrice ?? existing.expectedPrice;

    existing.name = `${brand} ${model}${variant ? ` ${variant}` : ""}`.trim();
    existing.brand = brand;
    existing.model = model;
    existing.variant = variant;
    existing.category = req.body.category ?? existing.category;
    existing.transmission = req.body.transmission ?? existing.transmission;
    existing.colour = req.body.colour ?? existing.colour;
    existing.fuel = req.body.fuel ?? existing.fuel;
    existing.year = Number(req.body.year) || existing.year;
    existing.kmsDriven = req.body.kmsDriven ?? existing.kmsDriven;
    existing.registration = req.body.registration ?? existing.registration;
    existing.ownership = req.body.ownership ?? existing.ownership;
    existing.serviceHistory = req.body.serviceHistory ?? existing.serviceHistory;
    existing.accidentOrReplacement =
      req.body.accidentOrReplacement ?? existing.accidentOrReplacement;
    existing.expectedPrice = expectedPrice;
    existing.priceNumeric =
      Number(String(expectedPrice || "").replace(/[^0-9]/g, "")) || 0;
    existing.seats = Number(req.body.seats) || existing.seats;
    existing.badge = req.body.badge ?? existing.badge;
    existing.images = [...keptImages, ...newImages];

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to update car." });
  }
});

app.delete("/api/cars/:id", requireAdmin, async (req, res) => {
  try {
    const deleted = await Car.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Car not found." });
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── Photo Gallery (Happy Deliveries) ───────────────── */
app.get("/api/gallery", async (_req, res) => {
  try {
    const items = await GalleryItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/gallery", requireAdmin, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Image file is required." });
    }

    const uploaded = await uploadBufferAsWebp(
      req.file.buffer,
      "forvex-drives/gallery"
    );

    const entry = await GalleryItem.create({
      src: uploaded.secure_url,
      publicId: uploaded.public_id,
      title: (req.body.title || "Happy Delivery").trim(),
      subtitle: (req.body.subtitle || "Delivered with Forvex Drives").trim(),
    });

    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to upload photo." });
  }
});

app.delete("/api/gallery/:id", requireAdmin, async (req, res) => {
  try {
    const deleted = await GalleryItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Photo not found." });
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── Testimonials ───────────────────────────────────── */
app.get("/api/testimonials", async (_req, res) => {
  try {
    const items = await Testimonial.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/testimonials", requireAdmin, async (req, res) => {
  try {
    const { name, location, vehicle, rating, quote } = req.body;
    if (!name || !quote) {
      return res.status(400).json({ error: "Name and quote are required." });
    }

    const entry = await Testimonial.create({
      name: name.trim(),
      location: (location || "Kerala, India").trim(),
      vehicle: (vehicle || "").trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      quote: quote.trim(),
    });

    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to add testimonial." });
  }
});

app.delete("/api/testimonials/:id", requireAdmin, async (req, res) => {
  try {
    const deleted = await Testimonial.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Testimonial not found." });
    res.json({ deleted: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ── Start Server & Connect MongoDB ─────────────────── */
async function start() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB Atlas");
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`FORVEX DRIVES backend running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start backend:", err);
  process.exit(1);
});
