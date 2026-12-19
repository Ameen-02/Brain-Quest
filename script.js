
/* =====================================================
   BRAIN QUEST - COMPLETE GAME ENGINE
   HTML + CSS + JAVASCRIPT
   ===================================================== */

"use strict";

/* =====================================================
   1. GAME CONFIGURATION
   ===================================================== */

const CONFIG = {
    totalLevels: 100,
    startingCoins: 100,
    levelReward: 20,
    hintCost: 20,
    skipCost: 30,
    adReward: 50
};

const SAVE_KEY = "brainQuestSave_v1";


/* =====================================================
   2. PUZZLE DATABASE - 100 LEVELS
   ===================================================== */

const puzzles = [

{
q: "What has hands but cannot clap?",
e: "🕰️",
o: ["A Clock", "A Robot", "A Statue", "A Tree"],
a: 0,
h: "You use it to know the time."
},

{
q: "Which number comes next? 2, 4, 8, 16, ?",
e: "🔢",
o: ["20", "24", "32", "30"],
a: 2,
h: "Every number is multiplied by 2."
},

{
q: "How many months have 28 days?",
e: "📅",
o: ["1", "2", "6", "12"],
a: 3,
h: "Think carefully. Every month has at least 28 days."
},

{
q: "What gets wetter as it dries?",
e: "🧽",
o: ["A Towel", "A Fan", "A Sponge", "A Shirt"],
a: 0,
h: "You use it after taking a shower."
},

{
q: "Which word becomes shorter when you add two letters?",
e: "🧠",
o: ["Small", "Short", "Long", "Tall"],
a: 1,
h: "Add E and R to the word."
},

{
q: "What has a neck but no head?",
e: "🍾",
o: ["A Bottle", "A Shirt", "A Snake", "A Chair"],
a: 0,
h: "You can fill it with water."
},

{
q: "If you have 3 apples and take away 2, how many do you have?",
e: "🍎",
o: ["1", "2", "3", "5"],
a: 1,
h: "You took away two apples. They are yours now."
},

{
q: "What comes once in a minute, twice in a moment, but never in a thousand years?",
e: "🔤",
o: ["Letter A", "Letter M", "Letter T", "Letter O"],
a: 1,
h: "Look at the spelling of the words."
},

{
q: "Which is heavier: 1 kg of iron or 1 kg of cotton?",
e: "⚖️",
o: ["Iron", "Cotton", "Both Equal", "Depends"],
a: 2,
h: "Check their weight, not their size."
},

{
q: "What has keys but cannot open locks?",
e: "🎹",
o: ["A Piano", "A Door", "A Box", "A Car"],
a: 0,
h: "You can play music with it."
},

{
q: "What has an eye but cannot see?",
e: "🪡",
o: ["A Needle", "A Camera", "A Fish", "A Storm"],
a: 0,
h: "It is used for sewing."
},

{
q: "Which number is missing? 5, 10, 15, 20, ?",
e: "🔢",
o: ["22", "24", "25", "30"],
a: 2,
h: "Add 5 each time."
},

{
q: "A rooster lays an egg on a roof. Which side does it roll?",
e: "🐓",
o: ["Left", "Right", "Both", "Neither"],
a: 3,
h: "Think about what roosters can actually do."
},

{
q: "What has cities but no houses, forests but no trees?",
e: "🗺️",
o: ["A Map", "A Book", "A Painting", "A Dream"],
a: 0,
h: "You use it to find places."
},

{
q: "What goes up but never comes down?",
e: "🎂",
o: ["A Balloon", "Your Age", "Smoke", "A Rocket"],
a: 1,
h: "It increases every birthday."
},

{
q: "How many sides does a circle have?",
e: "⭕",
o: ["1", "2", "3", "0"],
a: 1,
h: "Think about its inside and outside boundaries."
},

{
q: "If 5 machines make 5 toys in 5 minutes, how long do 100 machines take to make 100 toys?",
e: "🏭",
o: ["5 Minutes", "20 Minutes", "100 Minutes", "10 Minutes"],
a: 0,
h: "Each machine makes one toy in five minutes."
},

{
q: "What can travel around the world while staying in one corner?",
e: "✉️",
o: ["A Bird", "A Stamp", "A Plane", "A Cloud"],
a: 1,
h: "Look at the corner of an envelope."
},

{
q: "Which number is different? 2, 4, 8, 10, 16",
e: "🔢",
o: ["2", "4", "10", "16"],
a: 2,
h: "All the others are powers of two."
},

{
q: "What has teeth but cannot bite?",
e: "🪮",
o: ["A Lion", "A Comb", "A Wolf", "A Shark"],
a: 1,
h: "You use it on your hair."
},

{
q: "What has a thumb and four fingers but is not alive?",
e: "🧤",
o: ["A Glove", "A Hand", "A Doll", "A Robot"],
a: 0,
h: "You wear it in winter."
},

{
q: "If yesterday was Monday, what day is tomorrow?",
e: "📆",
o: ["Tuesday", "Wednesday", "Thursday", "Sunday"],
a: 1,
h: "Today is Tuesday."
},

{
q: "What can you catch but cannot throw?",
e: "🤧",
o: ["A Ball", "A Cold", "A Stone", "A Fish"],
a: 1,
h: "It can make you sneeze."
},

{
q: "Which is the odd one out?",
e: "🍎",
o: ["Apple", "Banana", "Carrot", "Mango"],
a: 2,
h: "Three are fruits."
},

{
q: "A farmer has 17 sheep. All but 9 run away. How many remain?",
e: "🐑",
o: ["8", "9", "17", "0"],
a: 1,
h: "All but nine means nine remain."
},

{
q: "What has a face and two hands but no arms or legs?",
e: "⏰",
o: ["A Clock", "A Monkey", "A Doll", "A Mirror"],
a: 0,
h: "It hangs on a wall."
},

{
q: "What is full of holes but still holds water?",
e: "🧽",
o: ["A Net", "A Sponge", "A Basket", "A Pipe"],
a: 1,
h: "Think about something used for washing dishes."
},

{
q: "Which number comes next? 1, 1, 2, 3, 5, 8, ?",
e: "🔢",
o: ["10", "11", "13", "15"],
a: 2,
h: "Add the previous two numbers."
},

{
q: "What has one head, one foot and four legs?",
e: "🛏️",
o: ["A Bed", "A Horse", "A Table", "A Chair"],
a: 0,
h: "You sleep on it."
},

{
q: "What begins with T, ends with T and has T inside?",
e: "☕",
o: ["Tent", "Teapot", "Toast", "Ticket"],
a: 1,
h: "You can pour tea from it."
},

{
q: "If you overtake the person in second place, what position are you in?",
e: "🏃",
o: ["First", "Second", "Third", "Fourth"],
a: 1,
h: "You take their position."
},

{
q: "Which number is missing? 3, 6, 12, 24, ?",
e: "🔢",
o: ["36", "42", "48", "54"],
a: 2,
h: "Double the previous number."
},

{
q: "What has branches but no fruit, trunk or leaves?",
e: "🏦",
o: ["A Tree", "A Bank", "A River", "A Forest"],
a: 1,
h: "You can deposit money there."
},

{
q: "How many times can you subtract 10 from 100?",
e: "➖",
o: ["1", "5", "10", "Unlimited"],
a: 0,
h: "After the first subtraction, you are subtracting from 90."
},

{
q: "What runs but never walks?",
e: "💧",
o: ["A Person", "A River", "A Dog", "A Car"],
a: 1,
h: "It flows towards the sea."
},

{
q: "Which is the smallest?",
e: "🔍",
o: ["0.5", "0.05", "0.15", "0.25"],
a: 1,
h: "Compare the decimal places."
},

{
q: "What has four wheels and flies?",
e: "🚛",
o: ["A Plane", "A Garbage Truck", "A Bicycle", "A Boat"],
a: 1,
h: "Think about what flies around rubbish."
},

{
q: "If 2 cats catch 2 mice in 2 minutes, how many cats catch 100 mice in 100 minutes?",
e: "🐱",
o: ["1", "2", "50", "100"],
a: 1,
h: "Each cat catches one mouse every two minutes."
},

{
q: "What has words but never speaks?",
e: "📖",
o: ["A Book", "A Radio", "A Teacher", "A Phone"],
a: 0,
h: "You read it."
},

{
q: "Which number does not belong? 9, 16, 25, 36, 45",
e: "🔢",
o: ["9", "25", "36", "45"],
a: 3,
h: "The others are perfect squares."
},

{
q: "A plane crashes on the border of two countries. Where do they bury the survivors?",
e: "✈️",
o: ["Country A", "Country B", "At The Border", "Nowhere"],
a: 3,
h: "Survivors are alive."
},

{
q: "What has a ring but no finger?",
e: "📱",
o: ["A Telephone", "A Person", "A Glove", "A Tree"],
a: 0,
h: "It makes a ringing sound."
},

{
q: "Which is always coming but never arrives?",
e: "⏳",
o: ["Yesterday", "Tomorrow", "Today", "Morning"],
a: 1,
h: "When it arrives, it becomes today."
},

{
q: "What has 13 hearts but no other organs?",
e: "🃏",
o: ["A Human", "A Deck of Cards", "An Octopus", "A Robot"],
a: 1,
h: "Think about playing cards."
},

{
q: "How many times does the digit 1 appear from 1 to 20?",
e: "🔢",
o: ["10", "11", "12", "13"],
a: 2,
h: "Count the 1 in 1, 10, 11, 12...19."
},

{
q: "What has legs but cannot walk?",
e: "🪑",
o: ["A Chair", "A Dog", "A Bird", "A Horse"],
a: 0,
h: "You sit on it."
},

{
q: "A man has 4 daughters. Each daughter has one brother. How many children does he have?",
e: "👨‍👧",
o: ["4", "5", "8", "9"],
a: 1,
h: "All daughters share the same brother."
},

{
q: "Which comes next? J, F, M, A, M, J, ?",
e: "📅",
o: ["A", "J", "S", "O"],
a: 1,
h: "These are the first letters of the months."
},

{
q: "What can fill a room but takes up no space?",
e: "💡",
o: ["Furniture", "Light", "Water", "Air"],
a: 1,
h: "Switch it on to see."
},

{
q: "Which number is the odd one out? 1, 4, 9, 16, 20, 25",
e: "🔢",
o: ["4", "9", "20", "25"],
a: 2,
h: "The others are square numbers."
},

{
q: "If a clock shows 3:15, what is the angle between the hands?",
e: "🕒",
o: ["0°", "7.5°", "15°", "30°"],
a: 1,
h: "The hour hand has moved a little past 3."
},

{
q: "What has an end but no beginning?",
e: "🪢",
o: ["A Rope", "A Circle", "A Line Segment", "A Ring"],
a: 0,
h: "Think about a loose rope."
},

{
q: "Which word is spelled incorrectly in every dictionary?",
e: "📚",
o: ["Wrong", "Incorrectly", "Dictionary", "Misspelled"],
a: 1,
h: "Read the question literally."
},

{
q: "What can be broken without being touched?",
e: "🤝",
o: ["A Glass", "A Promise", "A Plate", "A Phone"],
a: 1,
h: "You make it with your word."
},

{
q: "If 10 birds sit on a tree and one is scared away, how many remain?",
e: "🐦",
o: ["9", "10", "1", "0"],
a: 3,
h: "The others fly away too."
},

{
q: "Which number comes next? 100, 90, 81, 73, ?",
e: "🔢",
o: ["66", "65", "64", "67"],
a: 0,
h: "Subtract 10, then 9, then 8, then 7."
},

{
q: "What belongs to you but other people use it more?",
e: "👤",
o: ["Your Money", "Your Name", "Your Shoes", "Your Phone"],
a: 1,
h: "People call you by it."
},

{
q: "What has a bottom at the top?",
e: "🦵",
o: ["A Leg", "A Mountain", "A Bottle", "A Cup"],
a: 0,
h: "Think about your body."
},

{
q: "A doctor gives you 3 pills and says take one every 30 minutes. How long until all are taken?",
e: "💊",
o: ["30 Minutes", "60 Minutes", "90 Minutes", "120 Minutes"],
a: 1,
h: "Take the first pill immediately."
},

{
q: "What goes through towns and over hills but never moves?",
e: "🛣️",
o: ["A Road", "A Car", "A Train", "A River"],
a: 0,
h: "You travel on it."
},

{
q: "Which number is missing? 1, 4, 9, 16, ?",
e: "🔢",
o: ["20", "24", "25", "36"],
a: 2,
h: "These are square numbers."
},

{
q: "What has a head and a tail but no body?",
e: "🪙",
o: ["A Snake", "A Coin", "A Fish", "A Lizard"],
a: 1,
h: "You can flip it."
},

{
q: "If 3 pencils cost ₹15, what do 7 pencils cost?",
e: "✏️",
o: ["₹25", "₹30", "₹35", "₹40"],
a: 2,
h: "Find the cost of one pencil."
},

{
q: "Which is the odd one out?",
e: "🌍",
o: ["Earth", "Mars", "Moon", "Venus"],
a: 2,
h: "Three are planets."
},

{
q: "What has no life but can die?",
e: "🔋",
o: ["A Battery", "A Rock", "A Chair", "A Table"],
a: 0,
h: "It powers your devices."
},

{
q: "What number is half of 100 plus 20?",
e: "🔢",
o: ["30", "60", "70", "40"],
a: 1,
h: "Half of 100 is 50."
},

{
q: "What has an endless supply of letters but starts empty?",
e: "📮",
o: ["A Mailbox", "A Book", "A Phone", "A Keyboard"],
a: 0,
h: "Letters are delivered to it."
},

{
q: "Which number is next? 1, 8, 27, 64, ?",
e: "🔢",
o: ["100", "125", "144", "216"],
a: 1,
h: "These are cubes of 1, 2, 3 and 4."
},

{
q: "What can you hold in your left hand but not your right hand?",
e: "✋",
o: ["Your Right Elbow", "Your Left Elbow", "Your Nose", "Your Phone"],
a: 0,
h: "Try bending your left arm."
},

{
q: "A basket has 6 eggs. You take 2. How many eggs do you have?",
e: "🥚",
o: ["2", "4", "6", "8"],
a: 0,
h: "You took two eggs."
},

{
q: "Which word has three consecutive double letters?",
e: "🔤",
o: ["Bookkeeper", "Mississippi", "Committee", "Success"],
a: 0,
h: "Look at the middle of the word."
},

{
q: "What is always in front of you but cannot be seen?",
e: "🔮",
o: ["The Past", "The Future", "The Sky", "The Ground"],
a: 1,
h: "It has not happened yet."
},

{
q: "How many edges does a cube have?",
e: "🧊",
o: ["6", "8", "10", "12"],
a: 3,
h: "Count all the lines joining its corners."
},

{
q: "If you multiply me by any other number, the answer always stays the same. What am I?",
e: "🔢",
o: ["1", "0", "2", "10"],
a: 1,
h: "Any number multiplied by this gives zero."
},

{
q: "What has a spine but no bones?",
e: "📚",
o: ["A Book", "A Fish", "A Snake", "A Human"],
a: 0,
h: "You can find it on a bookshelf."
},

{
q: "Which number comes next? 2, 6, 12, 20, 30, ?",
e: "🔢",
o: ["36", "40", "42", "44"],
a: 2,
h: "Add 4, 6, 8, 10 and then 12."
},

{
q: "If you drop a yellow hat into the Red Sea, what does it become?",
e: "🎩",
o: ["Red", "Yellow", "Wet", "Blue"],
a: 2,
h: "Think about what water does."
},

{
q: "What has 6 faces and 21 eyes but cannot see?",
e: "🎲",
o: ["A Dice", "A Robot", "A Monster", "A Clock"],
a: 0,
h: "You throw it while playing games."
},

{
q: "A man shaves several times a day but still has a beard. Who is he?",
e: "💈",
o: ["A Barber", "A Soldier", "A Teacher", "A Farmer"],
a: 0,
h: "He shaves other people."
},

{
q: "What number comes next? 11, 22, 33, 44, ?",
e: "🔢",
o: ["50", "55", "66", "77"],
a: 1,
h: "Add 11."
},

{
q: "Which has more letters: the alphabet or the post office?",
e: "📬",
o: ["Alphabet", "Post Office", "Same", "Neither"],
a: 1,
h: "Think about the number of letters received."
},

{
q: "What is at the end of a rainbow?",
e: "🌈",
o: ["Gold", "Pot", "Letter W", "Rain"],
a: 2,
h: "Look at the last letter of the word rainbow."
},

{
q: "If a clock takes 5 seconds to strike 6 times, how long to strike 12 times?",
e: "🔔",
o: ["10 Seconds", "11 Seconds", "12 Seconds", "15 Seconds"],
a: 1,
h: "Six strikes have five intervals. Twelve strikes have eleven."
},

{
q: "What has 88 keys but cannot open a single door?",
e: "🎹",
o: ["A Piano", "A Computer", "A Keyboard", "A Locker"],
a: 0,
h: "It is a musical instrument."
},

{
q: "Which number is missing? 2, 3, 5, 8, 12, ?",
e: "🔢",
o: ["15", "16", "17", "18"],
a: 2,
h: "Add 1, then 2, then 3, then 4, then 5."
},

{
q: "What is so fragile that saying its name breaks it?",
e: "🤫",
o: ["Glass", "Silence", "Ice", "Paper"],
a: 1,
h: "It disappears when you speak."
},

{
q: "You have two coins worth ₹3, but one is not a ₹1 coin. What are they?",
e: "🪙",
o: ["₹1 + ₹2", "₹1 + ₹1", "₹2 + ₹2", "₹3 + ₹0"],
a: 0,
h: "One coin is not ₹1, but the other can be."
},

{
q: "Which shape has the most sides?",
e: "🔷",
o: ["Triangle", "Square", "Pentagon", "Hexagon"],
a: 3,
h: "Compare 3, 4, 5 and 6."
},

{
q: "What can you serve but never eat?",
e: "🎾",
o: ["A Meal", "A Tennis Ball", "A Cake", "A Pizza"],
a: 1,
h: "Think about a tennis match."
},

{
q: "Which number comes next? 1, 2, 6, 24, 120, ?",
e: "🔢",
o: ["240", "360", "600", "720"],
a: 3,
h: "Multiply by 2, 3, 4, 5 and then 6."
},

{
q: "If you have 10 fish and 2 drown, how many are left?",
e: "🐟",
o: ["8", "10", "2", "0"],
a: 1,
h: "Fish live underwater."
},

{
q: "What has no beginning, middle or end?",
e: "⭕",
o: ["A Circle", "A Line", "A Square", "A Triangle"],
a: 0,
h: "Think about a continuous closed shape."
},

{
q: "What number becomes smaller when you turn it upside down?",
e: "🔢",
o: ["6", "8", "9", "0"],
a: 2,
h: "Turn it upside down and compare."
},

{
q: "What has roots nobody sees and is taller than trees?",
e: "⛰️",
o: ["A Mountain", "A Building", "A River", "A Cloud"],
a: 0,
h: "Think about a famous nature riddle."
},

{
q: "A father is 40 and his son is 10. After how many years will the father be twice as old?",
e: "👨‍👦",
o: ["10", "15", "20", "25"],
a: 2,
h: "Solve 40 + x = 2(10 + x)."
},

{
q: "Which number is missing? 7, 14, 28, 56, ?",
e: "🔢",
o: ["84", "100", "112", "120"],
a: 2,
h: "Double each number."
},

{
q: "What is the only question you cannot answer yes to truthfully?",
e: "🤔",
o: ["Are You Happy?", "Are You Asleep?", "Are You Hungry?", "Are You Alive?"],
a: 1,
h: "If you are asleep, can you answer?"
},

{
q: "What can be cracked, made, told and played?",
e: "😂",
o: ["A Joke", "A Glass", "A Game", "A Song"],
a: 0,
h: "People laugh at it."
},

{
q: "How many triangles are in a simple shape with one large triangle divided into four equal small triangles?",
e: "🔺",
o: ["3", "4", "5", "6"],
a: 2,
h: "Count the four small triangles and the big one."
}

];


/* =====================================================
   3. THEME DATABASE
   ===================================================== */

const themes = [

{
id: "classic",
name: "Classic Purple",
price: 0,
background: "linear-gradient(160deg,#8064f5,#684bd2 55%,#5037ad)",
preview: "linear-gradient(135deg,#8064f5,#5037ad)"
},

{
id: "sunset",
name: "Sunny Sunset",
price: 100,
background: "linear-gradient(160deg,#ffae70,#ff6b88 55%,#b54dc8)",
preview: "linear-gradient(135deg,#ffae70,#ff6b88)"
},

{
id: "ocean",
name: "Ocean Blue",
price: 150,
background: "linear-gradient(160deg,#45c9ed,#2386d5 55%,#2850aa)",
preview: "linear-gradient(135deg,#45c9ed,#2850aa)"
},

{
id: "candy",
name: "Candy World",
price: 200,
background: "linear-gradient(160deg,#ff9bd1,#d56bdf 55%,#8e55ce)",
preview: "linear-gradient(135deg,#ff9bd1,#8e55ce)"
},

{
id: "forest",
name: "Magic Forest",
price: 250,
background: "linear-gradient(160deg,#70dba1,#31a87d 55%,#206a66)",
preview: "linear-gradient(135deg,#70dba1,#206a66)"
},

{
id: "space",
name: "Galaxy Space",
price: 300,
background: "linear-gradient(160deg,#5256a9,#30265e 55%,#17152f)",
preview: "linear-gradient(135deg,#5256a9,#17152f)"
}

];


/* =====================================================
   4. GAME STATE
   ===================================================== */

let game = {

    coins: CONFIG.startingCoins,

    unlockedLevel: 1,

    completedLevels: [],

    currentLevel: 1,

    selectedTheme: "classic",

    ownedThemes: ["classic"],

    sound: true,

    music: true,

    vibration: true

};

let hintRevealed = false;
let levelRewardEarned = 0;
let toastTimer = null;


/* =====================================================
   5. HTML ELEMENT REFERENCES
   ===================================================== */

const $ = id => document.getElementById(id);

const homeScreen = $("homeScreen");
const levelScreen = $("levelScreen");
const gameScreen = $("gameScreen");
const completeScreen = $("completeScreen");
const themeScreen = $("themeScreen");
const settingsScreen = $("settingsScreen");

const levelGrid = $("levelGrid");
const themeGrid = $("themeGrid");

const answerOptions = $("answerOptions");

const rewardModal = $("rewardModal");
const hintModal = $("hintModal");


/* =====================================================
   6. SAVE AND LOAD GAME
   ===================================================== */

function saveGame() {

    try {

        localStorage.setItem(
            SAVE_KEY,
            JSON.stringify(game)
        );

    } catch (error) {

        console.warn("Game could not be saved:", error);

    }

}


function loadGame() {

    try {

        const saved = localStorage.getItem(SAVE_KEY);

        if (!saved) return;

        const data = JSON.parse(saved);

        if (!data || typeof data !== "object") return;

        game.coins = Math.max(
            0,
            Number(data.coins) || 0
        );

        game.unlockedLevel = Math.min(
            CONFIG.totalLevels,
            Math.max(1, Number(data.unlockedLevel) || 1)
        );

        game.completedLevels = Array.isArray(data.completedLevels)
            ? data.completedLevels.filter(
                n => Number.isInteger(n) &&
                n >= 1 &&
                n <= CONFIG.totalLevels
            )
            : [];

        game.selectedTheme = themes.some(
            t => t.id === data.selectedTheme
        ) ? data.selectedTheme : "classic";

        game.ownedThemes = Array.isArray(data.ownedThemes)
            ? [...new Set(
                data.ownedThemes.filter(
                    id => themes.some(t => t.id === id)
                )
            )]
            : ["classic"];

        if (!game.ownedThemes.includes("classic")) {
            game.ownedThemes.unshift("classic");
        }

        game.sound = data.sound !== false;
        game.music = data.music !== false;
        game.vibration = data.vibration !== false;

    } catch (error) {

        console.warn("Could not load saved game:", error);

    }

}


/* =====================================================
   7. SCREEN NAVIGATION
   ===================================================== */

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {

        screen.classList.remove("active");

    });

    const target = $(screenId);

    if (target) {

        target.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    updateCoins();

}


function goHome() {

    closeAllModals();
    showScreen("homeScreen");

}


function goToLevels() {

    renderLevels();
    showScreen("levelScreen");

}


function goToThemes() {

    renderThemes();
    showScreen("themeScreen");

}


document.querySelectorAll("[data-back]").forEach(button => {

    button.addEventListener("click", () => {

        showScreen(button.dataset.back);

    });

});


/* =====================================================
   8. COIN SYSTEM
   ===================================================== */

function updateCoins() {

    const ids = [
        "coinCount",
        "levelCoinCount",
        "gameCoinCount",
        "themeCoinCount"
    ];

    ids.forEach(id => {

        const element = $(id);

        if (element) {
            element.textContent = game.coins;
        }

    });

}


function addCoins(amount) {

    game.coins += amount;

    saveGame();
    updateCoins();

}


function spendCoins(amount) {

    if (game.coins < amount) {

        showToast("Not enough coins! 🪙");
        return false;

    }

    game.coins -= amount;

    saveGame();
    updateCoins();

    return true;

}


/* =====================================================
   9. TOAST NOTIFICATIONS
   ===================================================== */

function showToast(message) {

    const toast = $("gameToast");

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2400);

}


/* =====================================================
   10. LEVEL SELECTION SYSTEM
   ===================================================== */

function renderLevels() {

    levelGrid.innerHTML = "";

    for (let i = 1; i <= CONFIG.totalLevels; i++) {

        const card = document.createElement("button");

        card.className = "level-card";

        const completed = game.completedLevels.includes(i);
        const unlocked = i <= game.unlockedLevel;

        if (completed) {

            card.classList.add("completed");

        } else if (i === game.unlockedLevel) {

            card.classList.add("current");

        } else if (!unlocked) {

            card.classList.add("locked");

        }

        if (!unlocked) {

            card.innerHTML = `
                <span>🔒</span>
                <span class="level-status">${i}</span>
            `;

            card.disabled = true;

        } else {

            card.innerHTML = `
                <span>${completed ? "⭐" : i}</span>
                <span class="level-status">
                    ${completed ? "Done" : "Play"}
                </span>
            `;

            card.addEventListener("click", () => {

                startLevel(i);

            });

        }

        levelGrid.appendChild(card);

    }

    updateLevelProgress();

}


function updateLevelProgress() {

    const completed = game.completedLevels.length;

    $("progressText").textContent =
        `${completed} / ${CONFIG.totalLevels}`;

    $("progressBar").style.width =
        `${completed / CONFIG.totalLevels * 100}%`;

}


/* =====================================================
   11. START LEVEL
   ===================================================== */

function startLevel(level) {

    if (level < 1 || level > CONFIG.totalLevels) return;

    if (level > game.unlockedLevel) {

        showToast("Complete previous levels first!");
        return;

    }

    game.currentLevel = level;

    hintRevealed = false;

    levelRewardEarned = 0;

    closeAllModals();

    loadPuzzle();

    showScreen("gameScreen");

}


function loadPuzzle() {

    const puzzle = puzzles[game.currentLevel - 1];

    if (!puzzle) return;

    $("currentLevelTitle").textContent =
        `LEVEL ${game.currentLevel}`;

    $("questionNumber").textContent =
        `LEVEL ${game.currentLevel} / 100`;

    $("puzzleQuestion").textContent = puzzle.q;

    $("puzzleImage").textContent = puzzle.e;

    $("answerFeedback").textContent = "";

    $("gameProgressBar").style.width =
        `${game.currentLevel / CONFIG.totalLevels * 100}%`;

    answerOptions.innerHTML = "";

    puzzle.o.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent = option;

        button.addEventListener("click", () => {

            checkAnswer(index, button);

        });

        answerOptions.appendChild(button);

    });

}


/* =====================================================
   12. ANSWER CHECKING
   ===================================================== */

function checkAnswer(selectedIndex, selectedButton) {

    const puzzle = puzzles[game.currentLevel - 1];

    if (!puzzle) return;

    const buttons = answerOptions.querySelectorAll(
        ".answer-option"
    );

    if (Array.from(buttons).some(button => button.disabled)) {
        return;
    }

    if (selectedIndex === puzzle.a) {

        buttons.forEach(button => {

            button.disabled = true;

        });

        selectedButton.classList.add("correct");

        $("answerFeedback").textContent =
            "🎉 Correct Answer! Brilliant!";

        $("answerFeedback").style.color = "#20b87a";

        vibrate(100);
        playTone(700, 0.12);

        setTimeout(() => {

            completeLevel(false);

        }, 1000);

    } else {

        selectedButton.classList.add("wrong");

        selectedButton.disabled = true;

        $("answerFeedback").textContent =
            "❌ Not quite! Try again.";

        $("answerFeedback").style.color = "#ed4964";

        vibrate(150);
        playTone(180, 0.15);

    }

}


/* =====================================================
   13. COMPLETE LEVEL
   ===================================================== */

function completeLevel(skipped = false) {

    const level = game.currentLevel;

    const alreadyCompleted =
        game.completedLevels.includes(level);

    if (!alreadyCompleted) {

        game.completedLevels.push(level);

        game.unlockedLevel = Math.max(
            game.unlockedLevel,
            Math.min(CONFIG.totalLevels, level + 1)
        );

    }

    let reward = 0;

    if (!skipped && !alreadyCompleted) {

        reward = CONFIG.levelReward;

        addCoins(reward);

    }

    levelRewardEarned = reward;

    $("earnedCoins").textContent = reward;

    saveGame();

    updateLevelProgress();

    showScreen("completeScreen");

    if (skipped) {

        showToast("Level skipped!");

    } else if (alreadyCompleted) {

        showToast("Level completed again!");

    } else {

        showToast(`You earned ${reward} coins! 🪙`);

    }

    vibrate(200);

    // GRAND PRIZE UNLOCK
if (currentLevel === 100) {
    localStorage.setItem("brainQuestPrizeUnlocked", "true");

    setTimeout(() => {
        showScreen("prizeScreen");
    }, 1500);

    return;
}

}


/* =====================================================
   14. NEXT LEVEL
   ===================================================== */

$("nextLevelBtn").addEventListener("click", () => {

    if (game.currentLevel >= CONFIG.totalLevels) {

        showToast("Congratulations! All 100 levels completed! 🏆");

        goToLevels();

        return;

    }

    const next = game.currentLevel + 1;

    startLevel(next);

});


$("levelMenuBtn").addEventListener("click", () => {

    goToLevels();

});


/* =====================================================
   15. HINT SYSTEM
   ===================================================== */

$("hintBtn").addEventListener("click", () => {

    const puzzle = puzzles[game.currentLevel - 1];

    if (!puzzle) return;

    if (hintRevealed) {

        $("hintText").textContent = "Hint: " + puzzle.h;

        $("buyHintBtn").textContent = "GOT IT!";

        $("buyHintBtn").disabled = true;

    } else {

        $("hintText").textContent =
            `Reveal a hint for ${CONFIG.hintCost} coins?`;

        $("buyHintBtn").textContent =
            `🪙 USE ${CONFIG.hintCost} COINS`;

        $("buyHintBtn").disabled = false;

    }

    hintModal.classList.add("show");

});


$("buyHintBtn").addEventListener("click", () => {

    if (hintRevealed) {

        hintModal.classList.remove("show");
        return;

    }

    if (!spendCoins(CONFIG.hintCost)) return;

    hintRevealed = true;

    const puzzle = puzzles[game.currentLevel - 1];

    $("hintText").textContent =
        "💡 Hint: " + puzzle.h;

    $("buyHintBtn").textContent = "GOT IT!";

    $("buyHintBtn").disabled = true;

    playTone(550, 0.1);

});


$("closeHintModal").addEventListener("click", () => {

    hintModal.classList.remove("show");

});


/* =====================================================
   16. SKIP LEVEL SYSTEM
   ===================================================== */

$("skipBtn").addEventListener("click", () => {

    if (!spendCoins(CONFIG.skipCost)) return;

    completeLevel(true);

});


/* =====================================================
   17. REWARDED AD SYSTEM - DEMO
   ===================================================== */

function openRewardModal() {

    rewardModal.classList.add("show");

}


function closeRewardModal() {

    rewardModal.classList.remove("show");

}


$("rewardBtn").addEventListener("click", openRewardModal);

$("addCoinBtn").addEventListener("click", openRewardModal);

$("closeRewardModal").addEventListener(
    "click",
    closeRewardModal
);


let adInProgress = false;

$("watchAdBtn").addEventListener("click", () => {

    if (adInProgress) return;

    // DEMO ONLY:
    // This is not a real advertisement.
    // Replace with an actual rewarded-ad SDK callback.

    const confirmed = window.confirm(
        "DEMO AD: Simulate a completed rewarded advertisement and receive 50 coins?"
    );

    if (!confirmed) return;

    adInProgress = true;

    $("watchAdBtn").disabled = true;

    $("watchAdBtn").textContent = "PLEASE WAIT...";

    showToast("Simulating rewarded advertisement...");

    setTimeout(() => {

        addCoins(CONFIG.adReward);

        adInProgress = false;

        $("watchAdBtn").disabled = false;

        $("watchAdBtn").textContent =
            "▶ WATCH & EARN 50 COINS";

        closeRewardModal();

        showToast("🎉 50 coins added!");

        playTone(800, 0.2);

    }, 2000);

});


/* =====================================================
   18. THEME SHOP
   ===================================================== */

function renderThemes() {

    themeGrid.innerHTML = "";

    themes.forEach(theme => {

        const owned = game.ownedThemes.includes(theme.id);

        const selected = game.selectedTheme === theme.id;

        const card = document.createElement("div");

        card.className = "theme-card";

        const preview = document.createElement("div");

        preview.className = "theme-preview";

        preview.style.background = theme.preview;

        const name = document.createElement("h3");

        name.textContent = theme.name;

        const button = document.createElement("button");

        button.className = "theme-buy-btn";

        if (selected) {

            button.textContent = "✓ SELECTED";

            button.classList.add("selected");

        } else if (owned) {

            button.textContent = "SELECT";

            button.classList.add("owned");

        } else {

            button.textContent = `🪙 ${theme.price}`;

        }

        button.addEventListener("click", () => {

            selectTheme(theme);

        });

        card.appendChild(preview);
        card.appendChild(name);
        card.appendChild(button);

        themeGrid.appendChild(card);

    });

}


function selectTheme(theme) {

    const owned = game.ownedThemes.includes(theme.id);

    if (owned) {

        game.selectedTheme = theme.id;

        applyTheme();

        saveGame();

        renderThemes();

        showToast(`${theme.name} activated! 🎨`);

        return;

    }

    if (!spendCoins(theme.price)) return;

    game.ownedThemes.push(theme.id);

    game.selectedTheme = theme.id;

    applyTheme();

    saveGame();

    renderThemes();

    showToast(`${theme.name} unlocked! 🎉`);

}


function applyTheme() {

    const theme = themes.find(
        t => t.id === game.selectedTheme
    );

    if (!theme) return;

    const background = document.querySelector(".game-background");

    background.style.background = theme.background;

}


 /* =====================================================
    19. SETTINGS SYSTEM
    ===================================================== */

function loadSettings() {

    $("soundToggle").checked = game.sound;

    $("musicToggle").checked = game.music;

    $("vibrationToggle").checked = game.vibration;

}


$("soundToggle").addEventListener("change", event => {

    game.sound = event.target.checked;

    saveGame();

});


$("musicToggle").addEventListener("change", event => {

    game.music = event.target.checked;

    saveGame();

});


$("vibrationToggle").addEventListener("change", event => {

    game.vibration = event.target.checked;

    saveGame();

});


/* =====================================================
   20. SOUND EFFECTS
   ===================================================== */

let audioContext = null;

function playTone(frequency, duration) {

    if (!game.sound) return;

    try {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        audioContext = audioContext || new AudioContextClass();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            0.12,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + duration
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + duration
        );

    } catch (error) {

        console.warn("Sound unavailable:", error);

    }

}


/* =====================================================
   21. VIBRATION
   ===================================================== */

function vibrate(duration) {

    if (!game.vibration) return;

    if ("vibrate" in navigator) {

        navigator.vibrate(duration);

    }

}


/* =====================================================
   22. MODAL MANAGEMENT
   ===================================================== */

function closeAllModals() {

    rewardModal.classList.remove("show");

    hintModal.classList.remove("show");

}


[rewardModal, hintModal].forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("show");

        }

    });

});


/* =====================================================
   23. HOME BUTTONS
   ===================================================== */

$("playBtn").addEventListener("click", () => {

    goToLevels();

});


$("themesBtn").addEventListener("click", () => {

    goToThemes();

});


$("settingsBtn").addEventListener("click", () => {

    loadSettings();

    showScreen("settingsScreen");

});


/* =====================================================
   24. INITIALIZE GAME
   ===================================================== */

function initializeGame() {

    loadGame();

    // The database must contain exactly 100 puzzles.
    if (puzzles.length !== CONFIG.totalLevels) {

        console.error(
            `Puzzle database error: Expected 100, found ${puzzles.length}`
        );

    }

    updateCoins();

    updateLevelProgress();

    renderLevels();

    renderThemes();

    loadSettings();

    applyTheme();

    showScreen("homeScreen");

    console.log("🧠 Brain Quest initialized!");

    console.log(
        `Loaded ${puzzles.length} puzzle levels.`
    );

}


document.addEventListener(
    "DOMContentLoaded",
    initializeGame
);

function openPrizeScreen() {
    const unlocked = localStorage.getItem(
        "brainQuestPrizeUnlocked"
    );

    if (unlocked === "true") {
        showScreen("prizeScreen");
    } else {
        showToast("Complete all 100 levels to unlock the prize!");
    }
}


function resetEntireGame() {

    const confirmReset = confirm(
        "Are you sure? All your game progress, coins, themes and prizes will be permanently reset!"
    );

    if (!confirmReset) return;

    // Delete all Brain Quest saved progress
    localStorage.removeItem("brainQuestPrizeUnlocked");
    localStorage.removeItem("brainQuestSave");

    // Reset game data
    localStorage.removeItem("brainQuest");

    // Clear all saved game data
    // Use this only if this browser storage belongs exclusively to this game.
    localStorage.clear();

    alert("Game has been completely reset!");

    location.reload();
}
