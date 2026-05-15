'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {

  class Order extends Model {

    static associate(models) {

      Order.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });

      Order.hasMany(models.OrderItem, {
        foreignKey: 'orderId',
        as: 'items'
      });

    }

  }

  Order.init({
    userId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Order',
  });

  return Order;
};