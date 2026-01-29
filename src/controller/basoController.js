const { eq } = require('drizzle-orm');
const db = require('../config/db.js');
const {product} = require("../config/schema.js")

// 1. Get all products
const getData = async (req, res) => {
  try {
    const rows = await db.select().from(product);
    res.status(200).json({
      message: 'berhasil get data',
      data: rows,
    });
  } catch (error) {
    throw error;
  }
};

// 2. Get product by ID
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const rows = await db.select().from(product).where(eq(product.id, Number(id)));
    res.status(200).json({
      message: 'berhasil get data',
      data: rows,
    });
  } catch (error) {
    throw error;
  }
};

// 3. Insert product
const createData = async (req, res) => {
  try {
    const data = {
      nama: req.body.nama,
      harga: req.body.harga,
    };
    await db.insert(product).values(data);
    res.status(201).json({
      message: 'berhasil simpan data di database',
    });
  } catch (error) {
    throw error;
  }
};

// 4. Update product
const updateData = async (req, res) => {
  try {
    const { id } = req.params;
    const data = {
      nama: req.body.nama,
      harga: req.body.harga,
    };
    await db.update(product).set(data).where(eq(product.id, Number(id)));
    res.status(200).json({
      message: 'berhasil update data',
    });
  } catch (error) {
    throw error;
  }
};

// 5. Delete product
const deleteData = async (req, res) => {
  try {
    const { id } = req.params;
    await db.delete(product).where(eq(product.id, Number(id)));
    res.status(201).json({
      message: 'berhasil delete data',
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getData,
  getById,
  createData,
  updateData,
  deleteData,
};