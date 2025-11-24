
const express = require("express");
const { registerAUser, loginUser, getAllUser, updateUser, deleteUser, getAUser, blockUser, unblockUser, updatePassword, forgotPasswordToken, resetPassword } = require("../controllers/userCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");
const userRouter = express.Router();
const rateLimitter = require("../utils/reqLimit");
 
/* Rate limiter */
const registerLimiter = rateLimitter(15 * 60 * 1000, 'minutes', 2, 'Too many accounts created');
// rateLimit(60*60*1000, 2, "secs", 2) in one hour only 2 request allowd 

/* all post routes */
userRouter.post("/register",registerLimiter, registerAUser);
userRouter.post("/login", loginUser);
userRouter.post("/forgot-password",forgotPasswordToken);

/* all get routes */
userRouter.get("/all-users",getAllUser);
userRouter.get("/:id",authMiddleware,getAUser);

/* All put routes */
userRouter.put("/update-profile", authMiddleware, updateUser);
userRouter.put("/block/:id", authMiddleware, isAdmin, blockUser);
userRouter.put("/unblock/:id", authMiddleware, isAdmin, unblockUser);
userRouter.put("/update-password", authMiddleware, updatePassword);
userRouter.put("/reset-password/:token",resetPassword);



/* All delete Route */
userRouter.delete("/:id", authMiddleware, isAdmin, deleteUser);

module.exports = userRouter;