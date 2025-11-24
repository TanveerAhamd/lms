const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");

const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;
  if (req?.headers?.authorization?.startsWith("Bearer")) {
    token = req?.headers?.authorization?.split(" ")[1];
    try {
      if (token) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded?.id);
        // console.log("finded user form token " , user);
      /* also attach the user object with request for proceed */
      // console.log("currentyly logged in user in authmiddleware ", user)
        req.user = user;
        next();
      }
    } catch (error) {
      throw new Error("Not Authorized, Please Login Again!");
    }
  } else {
    throw new Error("There is not token attached to the header... ");
  }
});

const isAdmin = asyncHandler(async (req, res, next) => {

  const { email } = req.user;
  const isAdmin = await User.findOne({ email: email })
  if (isAdmin.roles != "admin") {
    throw new Error("You are not admin to access this route");
  } else {
    next();
  }
});

const isInstructor = asyncHandler(async (req, res) => {

  const { email } = req.user;
  const isInstructor = await User.findOne({ email: email })
  if (isInstructor.roles != "instructor") {
    throw new Error("You are not Instructor to access this route");
  } else {
    next();
  }
});

const isBoth = asyncHandler(async (req, res, next) => {
  const { email } = req.user;
  const user = await User.findOne({ email: email });
  if (user.roles !== "admin" && user.roles !== "instructor") {
    throw new Error("You are not admin or instructor to access this route");
  } else {
    next();
  }
});

/* Extra =================>  restrictTo  = > it will use for all three upper checks , isAdmin, isInstructor, isBoth*/


const restrictTo = (...roles) => {
  // console.log("roles", roles)
  return asyncHandler(async (req, res, next) => {
    if (!req.user || !roles.includes(req.user.roles)) {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to access this route",
      });
    }
    next();
  });
};



module.exports = { authMiddleware, isAdmin, isInstructor, isBoth, restrictTo };

