let snippetModel = require("../models/snippetModel");

let addSnippet = (req,res)=>{
    snippetModel.addSnippet(req.body,res);
}

let getSnippets = (req,res)=>{
    snippetModel.getSnippets(res);
}

let editSnippet = (req, res) => {
    console.log(req.params.id)
    snippetModel.editSnippet(req.params.id, req.body, res);
}

let snippetDelete = (req, res) =>{
    snippetModel.snippetDelete(req.params.id, res);
}
module.exports = { addSnippet , getSnippets, editSnippet, snippetDelete};