const moongoose = require('mongoose');

const productSchema = new moongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: {
    type: String,
    required: true
  },
});


module.exports = moongoose.model('Product', productSchema);