const express = require('express');
const path = require('path');
const app = express();
const rutas = require('./routes/librosRoutes');
const port = 3000;
app.use('/api/libros', rutas);
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')))

app.listen(port,()=>{
    console.log('servidor corriendo')
})