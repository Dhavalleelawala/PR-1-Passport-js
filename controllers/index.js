const User = require("../models/user.model")
const bcrypt = require('bcrypt');

exports.signupPage=(req,res)=>{
    return res.render('./pages/signup');
}

exports.signup=async(req,res)=>{
    try {
        console.log(req.body);        
        req.body.password = await bcrypt.hash(req.body.password,10);
        await User.create(req.body);
        console.log("User created.");    
        return res.redirect('/login');    
    } catch (error) {
        console.log(error.message);
        
    }
}

exports.homePage=(req,res)=>{
    console.log(req.user);    
    return res.render('index');
}

exports.loginPage=(req,res)=>{
    return res.render('./pages/login');
}

exports.logout=(req,res)=>{
    req.logOut(()=>{
        return res.redirect('/');
    })
}

exports.profilePage =(req,res)=>{
    return res.render('./pages/profile');
}

exports.changePassPage=(req,res)=>{
    return res.render('./pages/changePass');
}

exports.changePass=async(req,res)=>{
    let {id} = req.params;
    const {oldPassword,newPassword,confirmPassword} = req.body;
   
    let user = await User.findById(id);

    let isValid = bcrypt.compare(user.password,oldPassword);

    if(isValid){
        if(newPassword == confirmPassword){
            user.password = await bcrypt.hash(newPassword,10);
            await user.save();
            console.log("Password change Successfully.");
            return res.redirect('/logout');
        }else{
            console.log("New Password and confirm Password not match.");        
            return res.redirect(req.get('Referrer') || '/');
        }
    }else{
        console.log("Old Password Not Match.");        
        return res.redirect(req.get('Referrer') || '/');
    }
}