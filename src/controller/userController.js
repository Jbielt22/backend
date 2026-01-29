const db = require("../config/db.js");
const bcrypt = require('bcrypt');

const register = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'username dan password wajib diisi'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO users (username, password) VALUES (?, ?)';
        await db.execute(query, [username, hashedPassword]);

        return res.status(201).json({
            status: 'success',
            message: 'register berhasil'
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    register
};

// GET semua data User
const tampilData = async (req, res) => {
    try {
        const query = 'SELECT * FROM user';
        const [rows] = await db.query(query);
        return res.status(200).json({
            message: 'berhasil get semua data user',
            data: rows
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'error get data user' });
    }
};

// GET data User by ID
const getByID = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'SELECT * FROM User WHERE id = ?';
        const [rows] = await db.query(query, [id]);
        return res.status(200).json({
            message: 'berhasil get data user by id',
            data: rows
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'error get data user by id' });
    }
};

// CREATE data User baru
const createData = async (req, res) => {
    try {
        const data = {
            Nama: req.body.Nama,
            Email: req.body.Email,
            Password: req.body.Password,
            Role: req.body.Role || 'user'
        };
        const query = 'INSERT INTO User (Nama, Email, Password, Role) VALUES (?, ?, ?, ?)';
        await db.execute(query, [data.Nama, data.Email, data.Password, data.Role]);
        return res.status(201).json({
            message: 'berhasil simpan data user ke database'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'error simpan data user' });
    }
};

// UPDATE data User
const updateData = async (req, res) => {
    try {
        const { id } = req.params;
        const data = {
            Nama: req.body.Nama,
            Email: req.body.Email,
            Password: req.body.Password,
            Role: req.body.Role
        };
        const query = 'UPDATE User SET Nama = ?, Email = ?, Password = ?, Role = ? WHERE id = ?';
        await db.execute(query, [data.Nama, data.Email, data.Password, data.Role, id]);
        return res.status(200).json({
            message: 'berhasil update data user'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'error update data user' });
    }
};

// DELETE data User
const deleteData = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM User WHERE id = ?';
        await db.execute(query, [id]);
        return res.status(200).json({
            message: 'berhasil delete data user'
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'error delete data user' });
    }
};

module.exports = {
tampilData,
createData,
updateData,
deleteData,
getByID,
register

};