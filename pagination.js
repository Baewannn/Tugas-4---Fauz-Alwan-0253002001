const { Product } = require('./models');

async function getProducts(page = 1) {

  const limit = 5;

  const data = await Product.findAndCountAll({
    limit: limit,
    offset: (page - 1) * limit
  });

  console.log(data);
}

getProducts();