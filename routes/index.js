var express = require('express');
var router = express.Router();

const Product = require('../models/Product');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/add-product', function(req, res, next) {
  res.render('products', { title: 'Add Product' });
});

router.post('/add-product', function(req, res, next) {
  const name = req.body.productName;
  const price = req.body.productPrice;
  const description = req.body.productDescription;
  const product = new Product({
    name,
    price,
    description
  });
  product.save()
    .then(() => {
      console.log('Product added successfully');
       return res.redirect('/'); 
    })
    .catch(err => {
      console.error('Error adding product:', err);
      return res.status(500).send('Internal Server Error');
    });
});


router.get('/display-products', function(req, res, next) {
  Product.find()
    .then(products => {
      res.render('display-products', { title: 'Display Products', products });
    })
    .catch(err => {
      console.error('Error fetching products:', err);
      res.status(500).send('Internal Server Error');
    });
});

router.get('/delete-product/:id', function(req, res, next) {
  const productId = req.params.id;
  Product.findByIdAndDelete(productId)
    .then(() => {
      console.log('Product deleted successfully');
      res.redirect('/display-products');
    }
    )
    .catch(err => {
      console.error('Error deleting product:', err);
      res.status(500).send('Internal Server Error');
    }
    );
});

router.get('/edit-product/:id', function(req, res, next) {
  const productId = req.params.id;
  Product.findById(productId)
    .then(product => {
      if (!product) {
        return res.status(404).send('Product not found');
      }
      res.render('edit-product', { title: 'Edit Product', product });
    })
    .catch(err => {
      console.error('Error fetching product for edit:', err);
      res.status(500).send('Internal Server Error');
    }
    );
});

router.post('/edit-product/:id', function(req, res, next) {
  const productId = req.params.id;
  const updatedData = {
    name: req.body.productName,
    price: req.body.productPrice,
    description: req.body.productDescription
  };
  
  Product.findByIdAndUpdate(productId, updatedData, { new: true })
    .then(updatedProduct => {
      if (!updatedProduct) {
        return res.status(404).send('Product not found');
      }
      console.log('Product updated successfully');
      res.redirect('/display-products');
    })
    .catch(err => {
      console.error('Error updating product:', err);
      res.status(500).send('Internal Server Error');
    });
});

module.exports = router;
