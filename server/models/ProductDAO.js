require('../utils/MongooseUtil');
const Models = require('./Models');

const ProductDAO = {

  async selectByCount() {
    return await Models.Product.countDocuments({});
  },

  async selectBySkipLimit(skip, limit) {
    return await Models.Product
      .find({})
      .skip(skip)
      .limit(limit)
      .exec();
  },

  async insert(product) {
    // mongoose tự tạo _id
    return await Models.Product.create(product);
  },

  async selectByID(_id) {
    return await Models.Product.findById(_id).exec();
  },

  async update(product) {
    return await Models.Product.findByIdAndUpdate(
      product._id,
      {
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category
      },
      { new: true }
    );
  },

  async delete(_id) {
    return await Models.Product.findByIdAndDelete(_id);
  },

  async selectTopNew(top) {
    return await Models.Product
      .find({})
      .sort({ cdate: -1 })
      .limit(top)
      .exec();
  },

  async selectTopHot(top) {
    const items = await Models.Order.aggregate([
      { $match: { status: 'APPROVED' } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product._id',
          sum: { $sum: '$items.quantity' }
        }
      },
      { $sort: { sum: -1 } },
      { $limit: top }
    ]).exec();

    const products = [];
    for (const item of items) {
      const product = await Models.Product.findById(item._id);
      if (product) products.push(product);
    }
    return products;
  },

  async selectByCatID(_cid) {
    return await Models.Product
      .find({ 'category._id': _cid })
      .exec();
  },

  async selectByKeyword(keyword) {
    return await Models.Product
      .find({ name: { $regex: keyword, $options: 'i' } })
      .exec();
  }

};

module.exports = ProductDAO;
