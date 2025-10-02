const express = require("express")
const { router } = require("./routes/allRoute")
const app = express()
const PORT = 8080
const path = require("path");


app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }))

app.use(express.static(path.join(__dirname, "public")));

app.use("/", router)

app.listen(PORT, (err) => {
    if (err) {
     console.log("Server is not running at" , PORT)
     return
    }
    console.log(`Server is running on http://localhost:${PORT}`)
})