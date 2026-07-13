const productosModel=require('../models/productos.model');

function listarPrpductos(req,res){
    const productos=productosModel.obtenerProductos();
    res.render('productos', {productos});
}

module.exports={
    listarPrpductos
};
