const express = require("express");
const sequelize = require("./db");
const Item = require("./models/item");

const app = express();

app.use(express.json());
app.use(express.static("public"));

// CREATE - Report an item
app.post("/api/items", async function (req, res) {
    try {
        const item = await Item.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// READ - Get all items
app.get("/api/items", async function (req, res) {
    try {
        const items = await Item.findAll();
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

// UPDATE - Modify an item
app.patch("/api/items/:id", async function (req, res) {
    try {
        const item = await Item.findByPk(req.params.id);

        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        await item.update(req.body);
        res.json(item);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Remove an item
app.delete("/api/items/:id", async function (req, res) {
    try {
        const item = await Item.findByPk(req.params.id);

        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        await item.destroy();
        res.json({ message: "Item deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

// Start server
async function start() {
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully");

        await sequelize.sync();
        console.log("Database tables ready");

        app.listen(process.env.PORT || 3000, function () {
            console.log("Server running");
        });

    } catch (error) {
        console.log(error.message);
    }
}

start();