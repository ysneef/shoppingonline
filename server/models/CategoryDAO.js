require('../utils/MongooseUtil');
const Models = require('./Models');

const CategoryDAO = {
  async selectAll() {
    return await Models.Category.find({}).exec();
  },

  async insert(category) {
    const result = await Models.Category.create({
      name: category.name
    });
    return result;
  },

  async update(category) {
    const newvalues = { name: category.name };
    return await Models.Category.findByIdAndUpdate(
      category._id,
      newvalues,
      { new: true }
    );
  },

  async delete(_id) {
    return await Models.Category.findByIdAndDelete(_id);
  },

  async selectByID(_id) {
    return await Models.Category.findById(_id).exec();
  }
};

module.exports = CategoryDAO;
