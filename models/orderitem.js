'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class OrderItem extends Model {

    static associate(models) {

      OrderItem.belongsTo(models.Product, {
        foreignKey: 'productId',
        as: 'product'
      });

    }

  }

  OrderItem.init({
    orderId: DataTypes.INTEGER,
    productId: DataTypes.INTEGER,
    qty: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'OrderItem',
  });

  return OrderItem;
};