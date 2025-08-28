module.exports = (fn) => {
    return (req , res , next) => {
        fn(req , res , next).catch(next);
    };
};



 




// function wrapAsync (fn) = {
//     return (req , res , next) => {
//         fn(req , res , next).catch(next);
//     };
// };   

// try catch jo block hota hai , isse better tarike se likhne ka format hota hai wrapAsync 


// hum 1 wrapAsync naam ka function banayenge , jiske arguments me 1 function ayega (fn) , ye function return karega arguments (req , res , next) 
//aur last function ka kaam hota hai , to execute the same function with the same parameters 