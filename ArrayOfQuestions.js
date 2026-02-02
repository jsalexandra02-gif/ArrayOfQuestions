/*creating an array of objects:
the questions are about the band Twenty One Pilots
and lyrics or promient lore are the answers*/
const questionsAndAnswers = [
    {
        question: "What song wraps up the 10 year lore of Twenty One Pilots",
        answer: "City Walls",
    }, {
        question: "What is the name of Twenty One Pilots first album?",
        answer: "Twenty One Pilots",
    }, {
        question: "What is the dystopian city central to the Twenty One Pilots lore name?",
        answer: "Dema",
    }, {
        question: "How many Bishops rule Dema?",
        answer: "9",
    }, {
        question: "What is the signal phrase for Banditos to identify each other and signifies the path to escape Dema?",
        answer: "East is Up",
    }, {
        question: "Who is the furry creature with antlers, big black eyes, and a fat belly that represents Tyler's creativity?",
        answer: "Ned",
    }, {
        question: "Who is protagonist of The Story of Dema?",
        answer: "Clancy",
    }, {
        question: "Who is the leader of the Banditos?",
        answer: "Torchbearer",
    }
];

//generate a random number based on the length of the array questionsAndAnswers
//added in Math.floor to round down to give whole numbers
const randomNumber = Math.floor(Math.random() * questionsAndAnswers.length);

//prompts user to answer a random question, from the array questionsAndAnswers
let userAnswer = window.prompt(questionsAndAnswers[randomNumber].question);

//alerts the user that they answered and what their answer was
window.alert("You answered: " + userAnswer);

/*alerts user to correct answer
using the random number generated above (randomNumber) for the correct index*/
window.alert("The correct answer was: " + questionsAndAnswers[randomNumber].answer);