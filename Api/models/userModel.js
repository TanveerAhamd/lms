const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const userSchema = new mongoose.Schema(
  {
    // Fields for both regular and OAuth users
    googleId: {
      type: String,
      required: false,
      unique: true,
      sparse: true, // Allows multiple null values
    },
    firstname: {
      type: String,
      required: function () {
        return !this.isOAuthUser;
      },
    },
    lastname: {
      type: String,
      required: function () {
        return !this.isOAuthUser;
      },
    },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    mobile: {
      type: String,
      required: function () {
        return !this.isOAuthUser;
      },
      unique: false,
      index: true,
    },
    password: {
      type: String,
      required: function () {
        return !this.isOAuthUser;
      },
    },
    // roles: {
    //   type: String,
    //   default: "user",
    // },
    roles: {
      type: String,
      enum: ["admin", "instructor", "user"], // Add all possible roles here
      default: "user",
    },
    profession: {
      type: String,
      required: function () {
        return !this.isOAuthUser;
      },
    },
    isOAuthUser: {
      type: Boolean,
      default: false,
    },
    // Fields specific to regular users (not OAuth)
    user_image: {
      type: String,
      default:
        "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png",
    },
    isblocked: {
      type: Boolean,
      default: false,
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    // Additional fields for business logic or integrations (e.g., Stripe)
    stripe_account_id: String,
    stripe_seller: {},
    stripeSession: {},
    courses : [],
  },
  {
    timestamps: true,
  }
);

// Middleware to hash password before saving (only if modified)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare entered password with hashed password
userSchema.methods.isPasswordMatched = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Method to create password reset token
userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.passwordResetExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
  return resetToken;
};

module.exports = mongoose.model("User", userSchema);
