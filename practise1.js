 //question1:create a variable of type string
 //  and try to add a number to it
 let a="abc"
 let b=2
 console.log(a+b)


 //question 2: use type of operator to 
 // find the datatype if the string  in 
 // last question
 console.log(typeof(a+b))


//question3: can you change the older string 
// number letter
const a1 = {
    name: "sabina",
    section: 1,
    isPrincipal: false
};

//a1 = "60";  //  allowed with let
//console.log(a1);


// no because in const string value is alreday define but allow in let 


//question 4: can you add a new key to the least object in privious question 
a1['names'] = "hari";   
console.log(a1);

//question 5 : create a word meaning dictionary of 5 words
const dictionary = {
   Ephemeral: "Lasting for a very short time; temporary.",
   Resilient: "Able to recover quickly from difficulties; strong and adaptable.",
   Serene: "Calm, peaceful, and untroubled.",
   Diligent: "Showing care and effort in doing one’s work or duties.",
   Harmony: "A pleasing arrangement of parts; peace and agreement."
};

const word = 'yakka';
if (dictionary[word]) {
    console.log(dictionary[word]);
} else {
    console.log("Word not found in dictionary.");
}