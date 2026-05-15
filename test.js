const { Order, Product } = require('./models');

async function test() {

  const data = await Order.findAll({
    include: [
      {
        association: 'user'
      },
      {
        association: 'items',
        include: [
          {
            model: Product,
            as: 'product'
          }
        ]
      }
    ]
  });

  console.log(JSON.stringify(data, null, 2));
}

test();