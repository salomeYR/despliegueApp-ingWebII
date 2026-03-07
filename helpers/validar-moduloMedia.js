const validarModuloMedia = (req) => {
    const validaciones = [];
    if (!req.body.serial) {
        validaciones.push('Serial es requerido');
    }
    if (!req.body.titulo) {
        validaciones.push('titulo es requerido');
    }
    if (!req.body.sipnosis) {
        validaciones.push('sipnosis es requerido');
    }
    if (!req.body.urlPelicula) {
        validaciones.push('urlPelicula es requerido');
    }
    if (!req.body.portada) {
        validaciones.push('portada es requerido');
    }
    if (!req.body.anoEstreno) {
        validaciones.push('año estreno es requerido');
    }
    if (!req.body.generoPrincipal) {
        validaciones.push('genero principal es requerido');
    }
    if (!req.body.directorPrincipal) {
        validaciones.push('director principal es requerido');
    }
    if (!req.body.productora) {
        validaciones.push('productora es requerido');
    }
    if (!req.body.tipo) {
        validaciones.push('tipo es requerido');
    }
    return validaciones;
}

module.exports = { validarModuloMedia };