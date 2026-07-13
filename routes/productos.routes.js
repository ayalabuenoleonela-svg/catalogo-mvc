const express = require('express');
const router=express.Router();
const productosContraller=require('../controllers/productos.controller');
router.get('/productos',productosContraller.listarPrpductos);
module.exports=router;
