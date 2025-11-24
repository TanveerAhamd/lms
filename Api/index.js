const express = require("express");
const app = express();
const dbConnect = require("./config/dbConnect");
const { notFound, handleError } = require("./middlewares/errorHandler");
const userRouter = require("./routes/userRoutes");
const bodyParser = require("body-parser");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const passport = require("passport");
const googleRouter = require("./routes/googleRoutes");
const dotenv = require("dotenv").config();
const PORT = process.env.PORT || 5000;
const passportSetup = require("./utils/passport");
const tutCatRouter = require("./routes/tutCatRoutes");
const tutorialRouter = require("./routes/tutorialRoutes");
const { newsLetterRouter } = require("./routes/newsLetterRoutes");
const reviewRouter = require("./routes/reviewsRoutes");
const contactRouter = require("./routes/contactRoutes");
const videoRouter = require("./routes/videoRoutes");
const docRouter = require("./routes/docRoutes");
const docCatRouter = require("./routes/DocCatRoutes");
const blogCatRouter = require("./routes/blogCatRoutes");
const blogRouter = require("./routes/blogRoutes");
const videoCatRouter = require("./routes/videoCatRoutes");
const courseCatRouter = require("./routes/courseCatRoutes");
const courseRouter = require("./routes/courseRoutes");
const rateLimiter = require("./utils/reqLimit");
const workRouter = require("./routes/workRoutes");
const projectCatRouter = require("./routes/projectCatRoutes");
const projectRouter = require("./routes/projectRoutes");
const bookRouter = require("./routes/bookRoutes");
const qnaRouter = require("./routes/qnaRoutes");

//Connecting DB
dbConnect();
/* steps for passport  1- session setup 2- initialize the passport and session */
// session middleware from express-session it will create token types session for loged in apps on browser like cokie
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
    resave: false,
    saveUninitialized: false,
    secret: process.env.SECRET_KEY,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      ttl: 12 * 60 * 60
    })
  })
);

/* trusted proxy will help to rate limit for identify same ip address */
app.set('trust proxy', 1);


/*  setp 2 of passport at index js */
//initialize the passport and session
app.use(passport.initialize());
app.use(passport.session());

//Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// For Testing app route
app.get("/", (req, res) => {
  // res.send("Helo from lms job portal server! ");
  res.send('<a href="http://localhost:4000/auth/google">Sign In with Google</a>');
  // res.send(`<a href="http://localhost:4000/google">Login With Google</a>`);
});

// rate limit for all api     
app.use("/api", rateLimiter(60 * 60 * 1000, "Secs", 50, "Only 50 Requests allowd!"));
//Routes middlewares
app.get("/api/testing", (req, res) => { res.json({ Message: "working" }) })
app.use("/api/user", userRouter); // middleware for all user routes
app.use("/", googleRouter);        // middleware for all google routes
app.use("/api/tutorial-category", tutCatRouter); // middleware for tutorialCatogery
app.use("/api/tutorial", tutorialRouter);
app.use("/api/newsletter", newsLetterRouter);
app.use("/api/review", reviewRouter);
app.use("/api/contact", contactRouter);
app.use("/api/video", videoRouter);
app.use("/api/video/category", videoCatRouter);
app.use("/api/doc", docRouter);
app.use("/api/doc/category", docCatRouter);
app.use("/api/blog", blogRouter);
app.use("/api/blog/category", blogCatRouter);
app.use("/api/course/category", courseCatRouter);
app.use("/api/course", courseRouter);
app.use("/api/work", workRouter);
app.use("/api/project/category", projectCatRouter);
app.use("/api/project", projectRouter);
app.use("/api/book-session", bookRouter);
app.use("/api/qna",qnaRouter);


//for json understanding  
app.use(express.json());

// Use route notFound middleware from error handler 
app.use(notFound);

// Use any error handleError middleware
app.use(handleError);

// Starting the Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
