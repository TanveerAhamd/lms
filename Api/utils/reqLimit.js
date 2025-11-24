


// const limitter = require("express-rate-limit");

// function rateLimitter(time,timeType, maxReq, message) {

//     let limit = limitter({
//         windowMs: time ? time : 15 * 60 * 1000, // if we have timer otherwise 15 minute default
//         max: maxReq ? maxReq : 50, // i.e max 5 request in 5 second Limit each IP to 100 requests per `window` (here, per 15 minutes).
//         standardHeaders: true, // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
//         legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
//         message: {
//             status: false,
//             code : "TOO_MANY_REQUESTS",
//             message: message + `, Too Many Request Please try again after ${time ? time + " " + timeType: " 15 minutes"}` || `Too Many Requests Please try again after ${time ? time + timeType: " 15 minutes"}`,
//         }
//     });
//     return limit;
// }


// module.exports = rateLimitter;

const limiter = require('express-rate-limit');

function rateLimiter(time, timeType, maxReq, message) {
    let limit = limiter({
        windowMs: time || 15 * 60 * 1000, // if we have timer otherwise 15 minute default
        max: maxReq || 50, // max number of requests
        standardHeaders: true, // draft-6: `RateLimit-*` headers; draft-7: combined `RateLimit` header
        legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
        message: {
            status: false,
            code: "TOO_MANY_REQUESTS",
            message: message || `Too Many Requests. Please try again after ${time ? time / 60000 + " minutes" : "15 minutes"}`,
        }
    });
    return limit;
}

module.exports = rateLimiter;
