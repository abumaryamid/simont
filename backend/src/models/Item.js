const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: true
  },
  tipe: {
    type: String,
    enum: ['Barang', 'Jasa'],
    required: true
  },
  kategori: {
    type: mongoose.Schema.Types.ObjectId,
    ref:'Category'
  },
  hargaBeli: {
    type: Number,
    required: true
  },
  hargaJual: {
    type: Number,
    required: true
  },
  stok: {
    type: Number,
    default: 0
  },
  gambar: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }  
});

module.exports = mongoose.model('Item', itemSchema);