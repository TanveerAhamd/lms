const { generateToken } = require("../config/jwtToken");
const validateMongodbId = require("../config/validateMongoDbid");
const User = require("../models/userModel");
const asyncHandler = require("express-async-handler");
const crypto = require("crypto");
const sendEmail = require("./emailCtrl");

/* Create A User */
const registerAUser = asyncHandler(async (req, res) => {
  const email = req.body.email;

  try {
    const findUser = await User.findOne({ email: email });

    if (!findUser) {
      const createUser = await User.create(req.body);
      res.status(201).json({
        status: true,
        message: "User created successfully",
        user: createUser,
      });
    } else {
      res.status(400).json({ status: false, message: "User Already Registered!" });
    }
  } catch (error) {
    throw new Error("Invalid Email or Password");
  }

});

/* login A User */
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  /* check if user Exists or not */
  const findUser = await User.findOne({ email: email });
  if (findUser && (await findUser.isPasswordMatched(password))) {
    res.status(200).json({
      status: true,
      message: "Logged In Successfully! ",
      token: generateToken(findUser?._id),
      role: findUser?.roles,
      username: findUser?.firstname + " " + findUser?.lastname,
      user_image: findUser?.user_image,
    });
  } else {
    throw new Error("Invalid Email or Password");
  }
});

/* Get All Users */
const getAllUser = asyncHandler(async (req, res) => {
  try {
    const allUser = await User.find();
    res.status(200).json({
      status: true,
      message: "All Users Fetched Successfully!",
      allUser,
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* Get A Users */
const getAUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongodbId(id);
  try {
    const getProfile = await User.findById(id);
    res.status(200).json({
      status: true,
      message: "User Found!",
      getProfile,
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* update a user profile */
const updateUser = asyncHandler(async (req, res) => {
  const { _id } = req.user;
  validateMongodbId(_id);
  try {
    const user = await User.findByIdAndUpdate(_id, req.body, { new: true });
    res.status(200).json({
      status: true,
      message: "Profile updated Successfully!",
      user: user,
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* Delete user by id */
const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongodbId(id);
  try {
    const deleteuser = await User.findByIdAndDelete(id);
    res.status(200).json({
      status: true,
      message: "User Deleted Successfully!",
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* block A User */
const blockUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongodbId(id);
  try {
    const block = await User.findByIdAndUpdate(
      id,
      { isblocked: true }, // isblocked is key in user model and it is casesenstive
      { new: true }
    );
    res.status(200).json({
      status: true,
      message: `User ${block.firstname} is Blocked Now!`,
      block,
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* Unblock A User */
const unblockUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongodbId(id);
  try {
    const unblock = await User.findByIdAndUpdate(
      id,
      { isblocked: false },
      { new: true }
    );
    res.status(200).json({
      status: true,
      message: `User ${unblock.firstname} is Unblocked Successfully!`,
      unblock,
    });
  } catch (error) {
    throw new Error(error);
  }
});

/* update A Password */
const updatePassword = asyncHandler(async (req, res) => {
  // console.log("update password hitted" ,req.user);
  const { _id } = req.user;
  const { password } = req.body;
  validateMongodbId(_id);
  try {
    const user = await User.findById(_id);
    if (user && (await user.isPasswordMatched(password))) {
      throw new Error("Please provide a new password instead of old one ... !");
    } else {
      user.password = password;
      await user.save();
      res.status(200).json({
        status: true,
        message: "Password Updated Successfully!",
      });
    }
  } catch (error) {
    throw new Error(error);
  }
});

// /* Forgot Password token */
// const forgotPasswordToken = asyncHandler(async (req, res) => {
//   const { email } = req.body;
//   const user = await User.findOne({ email: email });
//   if (!user) throw new Error("User not Exist with this email.");
//   try {
//     const token = await user.createPasswordResetToken();
//     await user.save();
//     const resetlink = `http://localhost:4000/api/user/reset-password/${token}`;
//     let data = {
//       to: email,
//       text: `Hey, ${user.firstname + " " + user.lastname}`,
//       subject: "Forgot Password | Reset Password Link",
//       html : resetlink,
//     }
//     // sendEmail(data); // it is imported from email controller
//     res.status(200).json(resetlink);
//   } catch (error) {
//     throw new Error(error);
//   }
// });

// /* reset password */
// const resetPassword = asyncHandler(async (req,res) => {
//   const { password } = req.body;
//   const { token } = req.params;
//   const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
//   const user = await User.findOne({
//     passwordResetToken: hashedToken,
//     passwordResetExpires: { $gt: Date.now() },
//   });
//   if (!user) throw new Error("Token Expired, Please try again.");
//   user.password = password;
//   user.passwordResetToken = undefined;
//   user.passwordResetExpires = undefined;
//   await user.save();
//   res.status(200).json({
//     status: true,
//     message: "Password Reset Successfully!",
//   });
// });

/* Forgot Password token */
const forgotPasswordToken = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email });
  if (!user) throw new Error("User does not exist with this email.");
  try {
    const token = user.createPasswordResetToken();
    await user.save();
    const resetLink = `http://localhost:4000/api/user/reset-password/${token}`;
    let data = {
      to: email,
      text: `Hey, ${user.firstname} ${user.lastname}`,
      subject: "Forgot Password | Reset Password Link",
      html: `<p>Click <a href="${resetLink}">here</a> to reset your password</p>`,
    };
    await sendEmail(data);
    res.status(200).json({ message: "Password reset link sent successfully.", resetLink });
  } catch (error) {
    throw new Error(error.message);
  }
});

/* Reset Password */
const resetPassword = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const { token } = req.params;
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });
  if (!user) throw new Error("Token expired, please try again.");
  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
  res.status(200).json({
    status: true,
    message: "Password reset successfully!",
  });
});

module.exports = {
  registerAUser,
  loginUser,
  getAllUser,
  updateUser,
  deleteUser,
  getAUser,
  blockUser,
  unblockUser,
  updatePassword,
  forgotPasswordToken,
  resetPassword,
};
