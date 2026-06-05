var miCatalogo = [];

miCatalogo[0] = {
    nombre:"Sorrentinos zambón ke tirí",
    imagen: "https://www.comodos.com.ar/wp-content/uploads/2024/10/sorrentinos-port-salut23-1.jpg",
    descripcion: "Delicados círculos de pasta fresca, rellenos de jamón ahumado y una mezcla cremosa de quesos artesanales, acompañados de mantequilla dorada y un toque de finas hierbas. Un bocado que transporta al comensal a los jardines del placer eterno."
};
miCatalogo[1] = {
    nombre: "Risotto Ambrosía",
    imagen: "https://thumbs.dreamstime.com/b/elegante-risotto-de-setas-adornado-con-trufas-y-microgreens-presentado-en-un-plato-blanco-421774506.jpg",
    descripcion: "Arroz cremoso, cocido lentamente con champiñones silvestres y esencia de trufa negra, coronado con un delicado polvo de parmesano. Cada cucharada es un encuentro con la perfección celestial."
};
miCatalogo[2] = {
    nombre: "Filet Thalassa",
    imagen: "https://recipes.saladmaster.com/sites/default/files/styles/recipe_page_shadowbox/public/lemon_dill_salmon.jpg?itok=B2nL7JMT",
    descripcion: "Filete de salmón fresco, horneado suavemente y aromatizado con limón y eneldo, acompañado de vegetales al vapor y un hilo de aceite de oliva virgen extra. Un viaje a los mares griegos en cada bocado."
};
miCatalogo[3] = {
    nombre: "Pollo Kallisti",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvg6nhgDbNDLvMnAn-_kQwqLWnbSHcunMHcg&s",
    descripcion: "Pechuga de pollo jugosa, rellena de espinaca tierna y ricotta cremosa, bañada con una reducción ligera de vino blanco y hierbas mediterráneas. Una obra maestra de sabor y elegancia."
    };

miCatalogo[4] = {
      nombre: "Moussaka Olympia",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJkn3xefLFDb9AoN2YVmDopVu-g8i_CIxg2g&s",
    descripcion: "Capas de berenjena, carne especiada y bechamel aterciopelada, gratinadas hasta alcanzar la perfección dorada. Un clásico que evoca los sabores de la antigua Grecia con un toque contemporáneo.",
}
miCatalogo[5] = {
      nombre: "Ensalada Gaia",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWZrg_5wKTGEXVEA6xt4RA_zYGP8aCF4IcHw&s",
    descripcion: "Quinoa esponjosa mezclada con semillas de granada, nueces caramelizadas y hierbas frescas, aliñada con vinagreta cítrica. Una combinación de frescura y vitalidad que honra a la madre tierra.",
}
miCatalogo[6] = {
      nombre: "Brownie Nectar",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUSK9MLt11tKms7mW68y1x3fKnkF10ITtIsQ&s",
    descripcion: "Brownie húmedo de chocolate intenso, acompañado de una bola de helado de vainilla y un ligero toque de salsa de caramelo. Un postre celestial que invita a rendirse ante el placer dulce."
}

function buscarElemento() {

    var palabraBuscada = document.getElementById("inputBuscador").value;

    var objetoEncontrado = miCatalogo.find(
        objeto => objeto.nombre.toLowerCase() == palabraBuscada.toLowerCase()
    );
    document.getElementById("encabezado").innerHTML=objetoEncontrado.nombre;
    document.getElementById("imagen").src=objetoEncontrado.imagen;
    document.getElementById("parrafoDescripcion").innerHTML=objetoEncontrado.descripcion;
}