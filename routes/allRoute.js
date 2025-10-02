const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    return res.render("home");
});

router.get("/about", (req, res) => {
    return res.render("about");
});

router.get("/contact", (req, res) => {
    return res.render("contact");
});

router.use((req, res) => {
    res.status(404).render("error"); 
});

module.exports = { router };
