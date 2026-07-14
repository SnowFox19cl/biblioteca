const db = require('../config/db');
const libro = require('../model/librosModel');

const listar = (req, res)=>{
    db.query('SELECT * FROM libros',(err, filas)=>{
        if(err){
            res.status(500).json({error:'no se pudo listar'});
            return;
        }
        const consulta = filas.map((fila)=>{
            fila = new libro(fila.id, fila.nombre, fila.autor, fila.anioPublicacion)
        })
        res.json(consulta)
    })
};

const agregar = (req, res)=>{
    const{nombre, autor, anioPublicacion} = req.body;
    db.query('INSERT INTO libros(nombre, autor, anioPublicacion) VALUES(?,?,?)',[nombre,autor,anioPublicacion],(err, resultado)=>{
        if(err){
            res.status(500).json({error:'no se pudo agregar'});
            return;
        }
        resultado = new libro(nombre, autor, anioPublicacion);
        res.json(resultado)
    })

};
const editar = (req, res)=>{
    const {id} = req.params;
    const{nombre, autor, anioPublicacion} = req.body;
    db.query('UPDATE libros SET nombre = ?,autor=?,anioPublicacion=? WHERE id =?)',[nombre,autor,anioPublicacion],(err, resultado)=>{
        if(err){
            res.status(500).json({error:'no se pudo editar'});
            return;
        }
        resultado = new libro(id, nombre, autor, anioPublicacion);
        res.json(resultado)
        
    })

};
const borrar = (req,res)=>{
    const {id} = req.params;
    db.query('DELETE FROM libros WHERE id = ?)',[id],(err, resultado)=>{
        if(err){
            res.status(500).json({error:'no se pudo borrar'});
            return;
        }
    })
};

module.exports = {agregar, borrar, listar, editar};