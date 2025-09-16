const { Router } = require("express");
const { homePage, signup, signupPage, loginPage,verifyOtp, logout, profilePage, changePassPage , changePass, emailConfirmPage, verifyOtpPage} = require("../controllers");
const passport = require("passport");

const router = Router();



router.get('/signup',signupPage);
router.post('/signup',signup);

router.get('/login',loginPage);
router.post('/login',passport.authenticate('local',{successRedirect:'/',failureRedirect:'/login'}));

router.get('/verifyotp',verifyOtpPage);
router.post('/verifyotp',verifyOtp);

router.use(passport.userAuth);

router.get('/logout',logout);

router.get('/',homePage);

router.get('/profile',profilePage);

router.get('/changePass',changePassPage);
router.post('/changePass/:id',changePass);



module.exports = router;