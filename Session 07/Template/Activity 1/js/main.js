console.log ("hi")

rides= [
    {id:0,
    name: "The Hulk",
    price: 10,
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
    },
    {id:1,
    name: "Mario",
    price: 50,
    days: ["Monday", "Wednesday", "Friday", "Saturday", "Sunday"]
    },
    {id:2,
    name: "Batman",
    price: 100,
    days: ["Tuesday", "Thursday", "Saturday", "Sunday"]
    }
]



let doubled = rides.map(( el, i) => {
    return (i === 1) ? el.price*=1 : el.price*=2;
})

console.log(doubled)



// Testing below:

let numericData = 10;

// Regular if statement
if (numericData >= 10) {
    console.log("Equal or greater than 10");
} else if (numericData > 0 && numericData < 10) {
    console.log("Between 0 and 10");
} else {
    console.log("Less than 1");
}

// The ternary operator can be used as a compact alternative to an if-statement
// CONDITION ? WHAT_HAPPENS_IF_TRUE : WHAT_HAPPENS_IF_FALSE
let answer = (numericData >= 10) ? "greater than or equal to 10" : "less than 10";
let odd_even = (numericData % 2 === 0) ? "even" : "odd";

console.log(answer)
console.log(odd_even)
