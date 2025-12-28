const readline = require("readline");

console.log("FILE STARTED");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Initial score object
let scores = {
    red: 0,
    blue: 0,
    green: 0,
    yellow: 0
};

// Opening Ceremony
function OpeningCeremony(callback) {
    console.log("Sports Day is starting...");

    let count = 0;
    const interval = setInterval(() => {
        console.log("Opening Ceremony in progress...");
        count++;

        if (count === 3) {
            clearInterval(interval);
            console.log("Initial Scores:", scores);
            callback(scores, Race100M);
        }
    }, 1000);
}

// Race 100M
function Race100M(scores, callback) {
    console.log("\nRace 100M will start in 3 seconds...");

    setTimeout(() => {
        let raceTimes = {
            red: Math.floor(Math.random() * 6) + 10,
            blue: Math.floor(Math.random() * 6) + 10,
            green: Math.floor(Math.random() * 6) + 10,
            yellow: Math.floor(Math.random() * 6) + 10
        };

        console.log("Race Times:", raceTimes);

        let sorted = Object.entries(raceTimes).sort((a, b) => a[1] - b[1]);

        scores[sorted[0][0]] += 50;
        scores[sorted[1][0]] += 25;

        console.log("Scores after Race100M:", scores);
        callback(scores, LongJump);
    }, 3000);
}

// Long Jump
function LongJump(scores, callback) {
    console.log("\nLong Jump will start in 2 seconds...");

    setTimeout(() => {
        let colors = ["red", "blue", "green", "yellow"];
        let winner = colors[Math.floor(Math.random() * colors.length)];

        scores[winner] += 150;

        console.log(`Long Jump Winner: ${winner}`);
        console.log("Scores after LongJump:", scores);

        callback(scores, HighJump);
    }, 2000);
}

// High Jump
function HighJump(scores, callback) {
    console.log("\nHigh Jump Event");

    rl.question(
        "Enter the color with highest jump (red/blue/green/yellow): ",
        (answer) => {
            answer = answer.trim().toLowerCase();

            if (scores.hasOwnProperty(answer)) {
                scores[answer] += 100;
                console.log(`High Jump Winner: ${answer}`);
            } else {
                console.log("Invalid input. No points awarded.");
            }

            console.log("Scores after HighJump:", scores);
            rl.close();
            callback(scores);
        }
    );
}

// Award Ceremony
function AwardCeremony(scores) {
    console.log("\nAward Ceremony");
    console.log("Final Scores:", scores);

    let maxScore = Math.max(...Object.values(scores));
    let winners = Object.keys(scores).filter(
        (color) => scores[color] === maxScore
    );

    console.log("Winner(s):", winners.join(", "));
}

// Start Event
OpeningCeremony((scores, nextEvent) => {
    nextEvent(scores, (scores, nextEvent) => {
        nextEvent(scores, (scores, nextEvent) => {
            nextEvent(scores, AwardCeremony);
        });
    });
});
