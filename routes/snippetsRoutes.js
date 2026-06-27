const express = require("express");
const snippetsController = require("../controller/snippetsController");

let router = express.Router(); //making the instance of app

router.post("/add",snippetsController.addSnippet);
router.get("/getSnippets",snippetsController.getSnippets);
router.put("/edit/:id",snippetsController.editSnippet); 
router.delete("/delete/:id",snippetsController.snippetDelete);

module.exports = router;