

const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");


app.get("/", async (req, res) => {
    try {
        // fetching data
        const response = await axios.get("https://potterapi-fedeperin.vercel.app/en/characters");

        // sending data 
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