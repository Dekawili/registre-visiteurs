const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database("visiteurs.db");

db.run(`
CREATE TABLE IF NOT EXISTS visiteurs (
id INTEGER PRIMARY KEY AUTOINCREMENT,
nom TEXT,
entreprise TEXT,
personne_visitee TEXT,
motif TEXT,
heure_entree TEXT,
heure_sortie TEXT
)
`);

app.get("/visiteurs", (req,res)=>{
db.all("SELECT * FROM visiteurs",(err,rows)=>{
if(err){
res.status(500).send(err);
}else{
res.send(rows);
}
});
});

app.post("/visiteurs",(req,res)=>{
const v = req.body;

db.run(
`INSERT INTO visiteurs (nom,entreprise,personne_visitee,motif,heure_entree)
VALUES (?,?,?,?,?)`,
[v.nom,v.entreprise,v.personne_visitee,v.motif,v.heure_entree],
function(err){
if(err){
res.status(500).send(err);
}else{
res.send({id:this.lastID});
}
}
);
});

app.listen(5000,()=>{
console.log("Serveur backend démarré sur port 5000");
});