const bcrypt = require('bcryptjs');

const users = []; // Mock database

const register = async (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = { id: users.length + 1, name, email, password: hashedPassword };
    users.push(newUser);

    res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
};

const jwt = require('jsonwebtoken');
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(user => user.email === email);   
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token });
};

module.exports = { register, login };
