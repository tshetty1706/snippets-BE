const { MongoClient, ObjectId } = require("mongodb");

const url = process.env.MONGO_URL;

let addSnippet = (obj,res)=>{
    
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("DevStack"); //if db not created automatically creates
    let collec = db.collection("Snippets");

    collec.insertOne(obj)
    .then((result)=> res.send(result))
    .catch((err)=>res.send(err)) //sends error
    .finally(()=>client.close()) //to close the collection after use

}

let getSnippets = (res)=>{
    
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("DevStack");
    let collec = db.collection("Snippets");

    collec.find().toArray()
    .then((result)=> res.send(result))
    .catch((err)=>res.send(err)) //sends error
    .finally(()=>client.close()) //to close the collection after use

}

let editSnippet = (id, obj, res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("DevStack");
    let collec = db.collection("Snippets");

    collec.updateOne({ _id: new ObjectId(id)}, {$set: obj})
    .then((result)=>res.send(result))
    .catch((err)=>console.log(err))
    .finally(()=>client.close()) 
}

let snippetDelete = (id, res)=>{
    let client = new MongoClient(url);
    client.connect();
    let db = client.db("DevStack");
    let collec = db.collection("Snippets");

    collec.deleteOne({ _id: new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>console.log(err))
    .finally(()=>client.close()) 
}

module.exports = { addSnippet, getSnippets, editSnippet , snippetDelete};