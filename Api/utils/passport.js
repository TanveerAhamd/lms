const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/userModel");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL:
        process.env.CALLBACK_URI ||
        "http://localhost:4000/auth/google/callback", // Ensure this matches the URI in Google Cloud Console
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        let user = await User.findOne({ email: profile.emails[0].value });

        if (user) {
          // Update the user's image URL if it's missing or different
          // if (!user.user_image || user.user_image !== profile.photos[0].value) {
          //   user.user_image = profile.photos[0].value;
          //   await user.save();
          // }
          return await done(null, user); // Return existing user if found
        } else {
          const newUser = await User.create({
            // googleId: profile.id,
            firstname: profile.name?.givenName || "", // Assign empty string if not provided
            lastname: profile.name?.familyName || "", // Assign empty string if not provided
            email: profile.emails[0].value,
            user_image: profile.photos[0].value, // Save the profile photo URL
            roles: "user",
            isOAuthUser: true, // Flag to indicate this user is created via OAuth
          })

          return done(null, newUser);
        }
      } catch (error) {
        console.error("Error in passport strategy", error);
        return done(error, null);
      }
    }
  )
);

passport.serializeUser((user, done) => {
  done(null, user.id); // Serialize user ID only
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
