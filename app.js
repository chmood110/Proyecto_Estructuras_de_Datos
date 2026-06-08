const listaDeCompras = [];

const agregarProducto = (producto) => {
  const productoLimpio = producto.trim();

  if (productoLimpio === '') {
    console.log('El producto no puede estar vacío.');
    return;
  }

  const existeProducto = listaDeCompras.some(
    (item) => item.toLowerCase() === productoLimpio.toLowerCase()
  );

  if (existeProducto) {
    console.log(`"${productoLimpio}" ya está en la lista.`);
    return;
  }

  listaDeCompras.push(productoLimpio);
  console.log(`"${productoLimpio}" fue agregado a la lista.`);
};

const eliminarProducto = (producto) => {
  const productoLimpio = producto.trim();

  const indice = listaDeCompras.findIndex(
    (item) => item.toLowerCase() === productoLimpio.toLowerCase()
  );

  if (indice === -1) {
    console.log(`"${productoLimpio}" no se encontró en la lista.`);
    return;
  }

  const productoEliminado = listaDeCompras.splice(indice, 1);
  console.log(`"${productoEliminado[0]}" fue eliminado de la lista.`);
};

const mostrarLista = () => {
  if (listaDeCompras.length === 0) {
    console.log('La lista de compras está vacía.');
    return;
  }

  console.log('\nLista de compras:');

  listaDeCompras.forEach((producto, index) => {
    console.log(`${index + 1}. ${producto}`);
  });
};

agregarProducto('Leche');
agregarProducto('Pan');
agregarProducto('Huevos');
agregarProducto('leche');
mostrarLista();

eliminarProducto('Pan');
mostrarLista();
