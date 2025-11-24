const googleRouter = require("express").Router();
const passport = require("passport");
const { generateToken } = require("../config/jwtToken");
const User = require("../models/userModel");
const expreAsyncHandler = require("express-async-handler");
const expressAsyncHandler = require("express-async-handler");

// Step 1: Redirect to Google OAuth for authentication
googleRouter.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Google OAuth callback URL
googleRouter.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    successRedirect: "/login/success",
    failureRedirect: "/login/failed",
  })
);

// Step 3: Successful login handler
googleRouter.get(
  "/login/success",
  expressAsyncHandler(async (req, res) => {
    if (req.user) {
      const findUser = await User.findOne({ email: req.user.email });
      if (findUser) {
        res.status(200).json({
          status: true,
          message: "Logged In Successfully! ",
          token: generateToken(findUser?._id),
          role: findUser?.roles,
          username: findUser?.firstname + " " + findUser?.lastname,
          user_image: findUser?.user_image,
          from: "Google /success",
        });
      } else {
        throw new Error("Something Went Wrong!");
      }
    }
  })
);

// Step 4: Failed login handler
googleRouter.get(
  "/login/failed",
  expressAsyncHandler(async (req, res) => {
    res.status(401).json({ status: false, message: "Login Failed!" });
  })
);

// Step 5: Logout handler
googleRouter.get(
  "/logout",
  expreAsyncHandler(async (req, res) => {
    req.logout();
    res.redirect("/");
  })
);

module.exports = googleRouter;
