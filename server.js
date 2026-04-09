// HW_04_26_XXY

const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

// set EJS as template engine
app.set("view engine", "ejs");

// home route
app.get("/", async (req, res) => {
    try {
        // fetching data from API
        const response = await axios.get("https://potterapi-fedeperin.vercel.app/en/characters");

        // sending data to EJS
        res.render("index", { characters: response.data });

    } catch (error) {
        console.error("API error:", error.message);
        res.send("Something went wrong while fetching data.");
    }
});

// start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});