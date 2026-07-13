const express = require('express');
const path=require('Path');
const app=express();
const productosRouter = require('./routes/productos.routes');
app.set('view engine', 'ejs');
app.set('views',path.join('__dirname', 'views')); 
app.use('/', productosRoutes);
app.listen(3000,()=>{
    console.log('Servidor corriendo en htpp://localhostt:3000');
});