// Cricket Tournament Analysis System (10 Marks)
// A cricket academy wants to analyze the performance of its players after a tournament.

// Create an array containing the following player scores:

// [45, 67, 89, 34, 90, 76, 54, 61]

// Write a JavaScript program that performs the following tasks:
// Calculate the total score of all players.
// Calculate the average score.
// Round the average score using the appropriate Math method.
// Count how many players scored 50 or above.
// Count how many players scored below 50.
// Find the highest score.
// Find the lowest score.
// If the average score is 70 or above, display "Excellent Team Performance".
// Otherwise display "Team Needs Improvement".
// Display a complete performance report showing:
// Total Players
// Total Score
// Average Score
// Highest Score
// Lowest Score
// Passed Players
// Failed Players
// Team Performance

var scores = [45, 67, 89, 34, 90, 76, 54, 61];

var total = 0;
var pass = 0;
var fail = 0;
var high = scores[0];
var low = scores[0];

for (var i = 0; i < scores.length; i++) {
    total += scores[i];

    if (scores[i] >= 50)
        pass++;
    else
        fail++;

    if (scores[i] > high)
        high = scores[i];

    if (scores[i] < low)
        low = scores[i];
}

var average = Math.round(total / scores.length);

console.log("Total Players: " + scores.length);
console.log("Total Score: " + total);
console.log("Average Score: " + average);
console.log("Highest Score: " + high);
console.log("Lowest Score: " + low);
console.log("Passed Players: " + pass);
console.log("Failed Players: " + fail);

if (average >= 70)
    console.log("Team Performance: Excellent Team Performance");
else
    console.log("Team Performance: Team Needs Improvement");




















// Football Team Selection System (10 Marks)
// A football academy has organized player trials to select the final team for an upcoming tournament. The academy has recorded each player's fitness score.

// Create the following two arrays:
// var players = ["Ali", "Ahmed", "Hamza", "Usman", "Bilal", "Ayan"];
// var fitnessScores = [75, 48, 90, 66, 40, 81];

// Write a JavaScript program that performs the following tasks:
// Using a for loop, display each player's name along with their fitness score.
// A player is selected if their fitness score is 60 or above; otherwise, the player is rejected.
// Count the total number of selected players.
// Count the total number of rejected players.
// Display the names of all selected players.
// Display the names of all rejected players.
// Find the highest fitness score and display:
// The highest score.
// The name of the player who achieved that score.
// Find the lowest fitness score and display:
// The lowest score.
// The name of the player who achieved that score.
// Calculate the total fitness score of all players.
// Calculate the average fitness score and round it using the appropriate JavaScript Math method.
// If the average fitness score is 70 or above, display:

var players = ["Ali", "Ahmed", "Hamza", "Usman", "Bilal", "Ayan"];
var fitnessScores = [75, 48, 90, 66, 40, 81];

var selectedPlayers = [];
var rejectedPlayers = [];
var selectedCount = 0;
var rejectedCount = 0;

var highestScore = fitnessScores[0];
var lowestScore = fitnessScores[0];
var highestPlayer = players[0];
var lowestPlayer = players[0];

var totalScore = 0;

for (i = 0; i < players.length; i++) {
    console.log(players[i] + ":" + fitnessScores[i])

    if (fitnessScores[i] >= 60) {
        console.log("selected");
        selectedPlayers.push(players[i]);
        selectedCount++;
    } else {
        console.log("rejected");
        rejectedPlayers.push(players[i]);
        rejectedCount++;
        totalScore += fitnessScores[i];
    }
}

console.log(Math.max(...players));
console.log(Math.min(...players));
console.log("selected players:" + selectedCount);
console.log("rejected players:" + rejectedCount);

var averageScore = Math.round(totalScore / players.length);
if (averageScore >= 70) {
    console.log("Average fitness score is 70 or above.");
} else {
    console.log("Average fitness score is below 70.");
}











