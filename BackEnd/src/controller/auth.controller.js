const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


async function getRegisterController(req, res) {
    res.render('register');
}

async function postRegisterController(req, res) {
    const { username, email, password } = req.body;

    const isUser = await userModel.findOne({
        $or: [
            { username: username },
            { email: email }
        ]
    })

    if (isUser) {
        return res.status(400).json({
            message: 'user already exist with this username and email'
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = userModel.create({
        username: username,
        email: email,
        password: password
    })

    const token = jwt.sign({ id: user._id }, process.env.JWT_KEY);

    res.cookie('token', token);

    return res.redirect('/')
}

async function getLoginController(req,res) {
   res.render('login')
}

async function postLoginController(req,res) {
    const {email,password} = req.body

    const user = await userModel.findOne({
        email:email
    })

    if(!user){
        return res.redirect('/login?error=user not found');
    }

    const ispass = await bcrypt.compare(password,user.password);

    if(!ispass){
        return res.redirect('/login?error=invalid password');
    }

    const token = jwt.sign({id:user._id}, process.env.JWT_KEY);

    res.cookie('token', token);

    return res.redirect('/');
}

async function userLogout(req,res) {
    res.clearCookie('token');
    return res.redirect('/auth/login');
}


module.exports = {
    getRegisterController,
    postRegisterController,
    getLoginController,
    postLoginController,
    userLogout
}