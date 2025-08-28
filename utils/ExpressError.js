//Day 45 : 05 : ExpressError : from line 3 to 11 

class ExpressError extends Error {
    constructor(statusCode , message) {
        super();
        this.statusCode = statusCode;
        this.message = message;
    }
}

module.exports = ExpressError; 