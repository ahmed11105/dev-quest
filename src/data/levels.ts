// ============================================================
// Dev Quest — Game Data
// ============================================================

export interface OwnershipTraining {
  claudeHelps: string[];
  studentMustDo: string[];
  mustExplain: string[];
}

export interface PortfolioProject {
  title: string;
  description: string;
  requirements: string[];
  deploymentInstructions: string;
  xp: number;
}

export interface TutorialStep {
  instruction: string;
  starterCode: string;
  expectedCode: string;
  validationKeywords: string[];
  hint: string;
  explanation: string;
}

export interface Mission {
  id: number;
  title: string;
  briefing: string;
  description: string;
  hint: string;
  starterCode: string;
  solution: string;
  validationKeywords: string[];
  xp: number;
  tutorial?: TutorialStep[];
  ownershipTraining: OwnershipTraining;
}

export interface BossChallenge {
  title: string;
  briefing: string;
  description: string;
  starterCode: string;
  solution: string;
  validationKeywords: string[];
  xp: number;
  portfolioProject: PortfolioProject;
}

export interface ReferenceLink {
  label: string;
  url: string;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  icon: string;
  learningGoal: string;
  realWorldExplanation: string;
  xpPerMission: number;
  bossXp: number;
  requiredXp: number;
  missions: Mission[];
  bossChallenge: BossChallenge;
  referenceLinks: ReferenceLink[];
}

// ============================================================
// Level 1 — The JavaScript Forge
// ============================================================

const level1: Level = {
  id: 1,
  title: "The JavaScript Forge",
  description:
    "Enter the forge where raw JavaScript is shaped into powerful tools. Master the fundamental building blocks every developer needs.",
  icon: "🔥",
  learningGoal:
    "Understand variables, functions, arrays, objects, and DOM manipulation — the core of all JavaScript development.",
  realWorldExplanation:
    "Every single web application is built on these fundamentals. Whether you work at a startup or a Fortune 500, you will use these concepts daily. Interviewers test these heavily.",
  xpPerMission: 100,
  bossXp: 500,
  requiredXp: 0,
  referenceLinks: [
    { label: "MDN: JavaScript Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/JavaScript_basics" },
    { label: "MDN: Functions", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
    { label: "MDN: Arrays", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" },
    { label: "MDN: Working with Objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" },
    { label: "MDN: DOM Manipulation", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents" },
  ],
  missions: [
    {
      id: 1,
      title: "Forging Variables",
      briefing: `Variables are containers that store data in your program. Think of them like labeled boxes — you give the box a name, and you put a value inside it.\n\nJavaScript has two main ways to declare variables:\n- const — for values that won't change (use this by default)\n- let — for values that will be reassigned later\n\nEvery value has a type. The three most common:\n- string — text, wrapped in quotes: "hello" or 'hello'\n- number — numeric values: 42, 3.14 (no quotes!)\n- boolean — true or false (like an on/off switch)\n\nTemplate literals let you embed variables directly into strings using backticks and \${}: \`Hello, \${name}\` instead of "Hello, " + name. They're cleaner and easier to read.\n\nReal-world use: Every app stores user data, settings, and state in variables. A shopping cart tracks item count (number), user name (string), and whether they're logged in (boolean).`,
      description:
        "Declare variables using let and const. Create a `userName` (string), an `userAge` (number), and an `isReady` (boolean). Then create a `greeting` that combines userName and userAge into a sentence.",
      hint: "Use template literals with backticks: `Hello, ${variable}` to build your greeting string.",
      starterCode: `// Declare your variables below
// 1. A string variable called userName
// 2. A number variable called userAge
// 3. A boolean variable called isReady

// 4. Create a greeting string that says:
//    "Hello, I'm <userName> and I'm <userAge> years old."
`,
      solution: `const userName = "Alex";
const userAge = 28;
const isReady = true;

const greeting = \`Hello, I'm \${userName} and I'm \${userAge} years old.\`;`,
      validationKeywords: ["const", "userName", "userAge", "isReady", "greeting"],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's start with the most basic building block in programming: a **variable**. A variable is like a labeled box — you give it a name, and you put a value inside.\n\nThe keyword \`const\` means "this value won't change." The value \`"Alex"\` is a **string** — that's just programmer-speak for text. Strings always go inside quotes.\n\nType this in the editor:\n\`const userName = "Alex";\``,
          starterCode: `// Welcome to the JavaScript Forge!\n// Type your first variable below:\n`,
          expectedCode: `const userName = "Alex";`,
          validationKeywords: ["const", "userName", "=", `"`],
          hint: `Type exactly: const userName = "Alex"; — don't forget the semicolon at the end!`,
          explanation: `You just created your first variable! \`const\` declares it, \`userName\` is the label, and \`"Alex"\` is the string value stored inside. The \`=\` sign means "assign this value." Every time you write \`userName\` from now on, JavaScript knows you mean \`"Alex"\`.`,
        },
        {
          instruction: `Great! Now let's learn two more data types.\n\n**Numbers** are written without quotes — just the digits: \`25\`, \`3.14\`, \`100\`. If you put quotes around a number like \`"25"\`, JavaScript treats it as text, not a number you can do math with.\n\n**Booleans** are simple on/off values: \`true\` or \`false\`. No quotes needed.\n\nAdd these two lines below your userName:\n\`const userAge = 25;\`\n\`const isReady = true;\``,
          starterCode: `const userName = "Alex";\n\n// Now add a number variable and a boolean variable:\n`,
          expectedCode: `const userName = "Alex";\n\nconst userAge = 25;\nconst isReady = true;`,
          validationKeywords: ["userAge", "25", "isReady", "true"],
          hint: `Remember: numbers have no quotes (25, not "25"), and booleans are just the words true or false (no quotes either).`,
          explanation: `Now you know the three most common types in JavaScript:\n- **string** — text in quotes: \`"Alex"\`\n- **number** — bare digits: \`25\`\n- **boolean** — \`true\` or \`false\`\n\nEvery piece of data in every app you'll ever build is one of these types (or built from them).`,
        },
        {
          instruction: `Now let's combine your variables into a sentence using a **template literal**. Instead of regular quotes, you use backticks (\\\`) and embed variables with \\\${variableName}.\n\nThis is way cleaner than gluing strings together with \`+\`.\n\nAdd this line at the bottom:\n\`const greeting = \\\`Hello, I'm \\\${userName} and I'm \\\${userAge} years old.\\\`;\``,
          starterCode: `const userName = "Alex";\n\nconst userAge = 25;\nconst isReady = true;\n\n// Create a greeting using a template literal:\n`,
          expectedCode: `const userName = "Alex";\n\nconst userAge = 25;\nconst isReady = true;\n\nconst greeting = \`Hello, I'm \${userName} and I'm \${userAge} years old.\`;`,
          validationKeywords: ["greeting", "${userName}", "${userAge}"],
          hint: `Use backticks (the key next to the 1 key) instead of regular quotes. Put variables inside \${}: \`Hello, I'm \${userName}\``,
          explanation: `Template literals are one of the most-used features in modern JavaScript. The backticks let you write readable strings with variables embedded right inside using \\\${...}. You'll use this pattern constantly — in UI text, log messages, API URLs, and more.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the difference between let, const, and var",
          "Show template literal syntax examples",
          "Suggest variable naming conventions",
        ],
        studentMustDo: [
          "Type out every variable declaration by hand — no copy-paste from Claude",
          "Change the variable values to something personal (your name, your age)",
          "Deliberately use let instead of const somewhere and observe what happens when you reassign",
        ],
        mustExplain: [
          "Why would you use const instead of let?",
          "What is a template literal and how does it differ from string concatenation?",
          "What happens if you try to reassign a const variable?",
        ],
      },
    },
    {
      id: 2,
      title: "Function Anvil",
      briefing: `Functions are reusable blocks of code. Instead of writing the same logic over and over, you wrap it in a function and call it whenever you need it.\n\nA regular function looks like this:\nfunction add(a, b) {\n  return a + b;\n}\n\nAn arrow function is a shorter syntax that does the same thing:\nconst add = (a, b) => a + b;\n\nKey concepts:\n- Parameters (a, b) are placeholders that receive values when you call the function\n- return sends a value back to wherever the function was called\n- Without return, a function gives back undefined\n\nYou call a function by using its name with parentheses: add(3, 5) gives you 8. The values you pass in (3 and 5) are called arguments.\n\nReal-world use: Every button click, form submission, and API call in a web app is handled by a function. Functions are the verbs of programming — they make things happen.`,
      description:
        "Write a function called `calculateDamage` that takes `basePower` and `multiplier` as parameters and returns their product. Then write an arrow function called `isAlive` that takes `hp` and returns true if hp > 0.",
      hint: "Arrow functions use the => syntax: const myFunc = (param) => { return something; }. For short bodies you can skip the braces.",
      starterCode: `// 1. Write a regular function called calculateDamage
//    Parameters: basePower, multiplier
//    Returns: basePower * multiplier


// 2. Write an arrow function called isAlive
//    Parameter: hp
//    Returns: true if hp > 0, false otherwise
`,
      solution: `function calculateDamage(basePower, multiplier) {
  return basePower * multiplier;
}

const isAlive = (hp) => hp > 0;`,
      validationKeywords: ["function", "calculateDamage", "return", "isAlive", "=>"],
      xp: 100,
      tutorial: [
        {
          instruction: `A **function** is a reusable block of code — you define it once, then call it whenever you need it. Think of it like a recipe: you write the steps once, then follow them every time you want to cook that dish.\n\nA regular function has three parts:\n- **name** — what you call it\n- **parameters** — the inputs it expects (in parentheses)\n- **return** — the value it sends back\n\nType this function:\n\`function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}\``,
          starterCode: `// Write your first function below:\n`,
          expectedCode: `function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}`,
          validationKeywords: ["function", "calculateDamage", "basePower", "multiplier", "return"],
          hint: `Start with the keyword "function", then the name, then parameters in parentheses. Inside the curly braces, use "return" to send back the result of basePower * multiplier.`,
          explanation: `You just wrote a function! When you call \`calculateDamage(10, 3)\`, JavaScript plugs 10 into \`basePower\` and 3 into \`multiplier\`, runs the code inside, and \`return\` sends back 30. Without \`return\`, the function would give back \`undefined\` — a common beginner mistake!`,
        },
        {
          instruction: `Now let's learn **arrow functions** — a shorter way to write functions that's very popular in modern JavaScript.\n\nInstead of the \`function\` keyword, you use \`=>\` (an arrow). When the function body is just one expression, you can skip the curly braces AND the \`return\` keyword — it returns automatically. This is called an **implicit return**.\n\nAdd this arrow function below your calculateDamage function:\n\`const isAlive = (hp) => hp > 0;\``,
          starterCode: `function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}\n\n// Now write an arrow function:\n`,
          expectedCode: `function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}\n\nconst isAlive = (hp) => hp > 0;`,
          validationKeywords: ["const", "isAlive", "=>", "hp"],
          hint: `Arrow syntax: const functionName = (parameter) => expression. The expression after => is automatically returned. So (hp) => hp > 0 returns true when hp is positive.`,
          explanation: `Arrow functions are everywhere in modern JavaScript. When a function is short (one line), the arrow syntax saves you from writing \`function\`, curly braces, and \`return\`. The expression \`hp > 0\` evaluates to \`true\` or \`false\`, so \`isAlive(50)\` returns \`true\` and \`isAlive(0)\` returns \`false\`.`,
        },
        {
          instruction: `You've defined two functions, but they don't do anything until you **call** them. You call a function by writing its name followed by parentheses with the values (called **arguments**) you want to pass in.\n\nAdd these lines to call your functions and log the results:\n\`const damage = calculateDamage(15, 3);\nconst alive = isAlive(damage);\nconsole.log("Damage dealt:", damage);\nconsole.log("Still alive?", alive);\``,
          starterCode: `function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}\n\nconst isAlive = (hp) => hp > 0;\n\n// Call your functions and log the results:\n`,
          expectedCode: `function calculateDamage(basePower, multiplier) {\n  return basePower * multiplier;\n}\n\nconst isAlive = (hp) => hp > 0;\n\nconst damage = calculateDamage(15, 3);\nconst alive = isAlive(damage);\nconsole.log("Damage dealt:", damage);\nconsole.log("Still alive?", alive);`,
          validationKeywords: ["calculateDamage(", "isAlive(", "console.log"],
          hint: `Call calculateDamage with two numbers like calculateDamage(15, 3) and store the result in a const. Then pass that result to isAlive. Use console.log to print the values.`,
          explanation: `This is the core loop of programming: define functions, call them with different inputs, and use the outputs. Notice how we passed the result of one function (\`damage\`) as the argument to another (\`isAlive\`). This chaining of functions is how real programs work — small, focused functions that build on each other.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain function declaration vs arrow function syntax",
          "Show examples of return values",
          "Clarify when to use each function style",
        ],
        studentMustDo: [
          "Write both functions from scratch without copying the solution",
          "Add a third function of your own invention that uses both regular and arrow syntax",
          "Call each function with different arguments and verify the outputs make sense",
        ],
        mustExplain: [
          "What does the return keyword do and what happens if you forget it?",
          "How is an arrow function different from a regular function?",
          "What are parameters and how do they receive values?",
        ],
      },
    },
    {
      id: 3,
      title: "Array Gauntlet",
      briefing: `Arrays are ordered lists of values. When you need to store multiple items — a list of usernames, a set of scores, a collection of products — you use an array.\n\nconst fruits = ["apple", "banana", "cherry"];\nfruits[0] is "apple" (arrays start counting at 0).\n\nArrays come with powerful built-in methods:\n- .push("item") — adds an item to the end of the array\n- .filter(callback) — creates a new array with only items that pass a test\n- .map(callback) — creates a new array by transforming every item\n\nThe key to .filter() and .map() is the callback function — a small function you pass in that runs on each item:\nconst big = numbers.filter(n => n > 10);  // keeps only numbers above 10\nconst doubled = numbers.map(n => n * 2);   // doubles every number\n\nImportant: .filter() and .map() do NOT change the original array. They return brand new arrays. .push() DOES modify the original.\n\nReal-world use: Search results, shopping carts, social media feeds — any list of data you see on a website is an array being filtered, mapped, or sorted.`,
      description:
        "Create an array called `inventory` with 5 item names. Use `.push()` to add a 6th item. Use `.filter()` to create a `longNames` array containing only items with more than 5 characters. Use `.map()` to create an `upperItems` array with all items uppercased.",
      hint: "The .filter() method takes a callback: arr.filter(item => item.length > 5). The .map() method transforms each element: arr.map(item => item.toUpperCase()).",
      starterCode: `// 1. Create an inventory array with 5 item strings


// 2. Add a 6th item using .push()


// 3. Filter items with more than 5 characters into longNames


// 4. Map all items to uppercase into upperItems
`,
      solution: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];

inventory.push("amulet");

const longNames = inventory.filter(item => item.length > 5);

const upperItems = inventory.map(item => item.toUpperCase());`,
      validationKeywords: ["inventory", ".push(", ".filter(", ".map(", "toUpperCase"],
      xp: 100,
      tutorial: [
        {
          instruction: `An **array** is an ordered list of values. When you need to store multiple items — a list of weapons, a set of scores, a collection of usernames — you use an array.\n\nArrays use square brackets \`[]\` and separate items with commas. Each item has a position (called an **index**) starting from 0.\n\nCreate your inventory array:\n\`const inventory = ["sword", "shield", "potion", "armor", "scroll"];\``,
          starterCode: `// Create your inventory array below:\n`,
          expectedCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];`,
          validationKeywords: ["const", "inventory", "[", "]"],
          hint: `Use square brackets and put each item in quotes, separated by commas: const inventory = ["item1", "item2", "item3", "item4", "item5"];`,
          explanation: `You just created an array with 5 items! You can access any item by its index: \`inventory[0]\` is \`"sword"\`, \`inventory[2]\` is \`"potion"\`. Remember, counting starts at 0, not 1 — this trips up every beginner at first, but it becomes second nature quickly.`,
        },
        {
          instruction: `Arrays have built-in **methods** — functions that come attached to every array. The first one to learn is \`.push()\`, which adds an item to the end of the array.\n\nUnlike some other methods, \`.push()\` **mutates** (changes) the original array directly.\n\nAdd a 6th item to your inventory:\n\`inventory.push("amulet");\``,
          starterCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\n// Add a 6th item using .push():\n`,
          expectedCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\ninventory.push("amulet");`,
          validationKeywords: ["inventory.push("],
          hint: `Call .push() on your array with the new item in quotes: inventory.push("amulet");`,
          explanation: `After \`.push("amulet")\`, your inventory now has 6 items. Even though we declared inventory with \`const\`, we can still modify the array's contents — \`const\` only prevents reassigning the variable itself (like \`inventory = something_else\`), not changing what's inside the array.`,
        },
        {
          instruction: `Now let's learn \`.filter()\` — one of the most powerful array methods. It creates a **new** array containing only the items that pass a test you define.\n\nYou give \`.filter()\` a small function (called a **callback**) that runs on each item. If the callback returns \`true\`, the item stays; if \`false\`, it's filtered out.\n\nFilter your inventory to keep only items with names longer than 5 characters:\n\`const longNames = inventory.filter(item => item.length > 5);\``,
          starterCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\ninventory.push("amulet");\n\n// Filter items with more than 5 characters:\n`,
          expectedCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\ninventory.push("amulet");\n\nconst longNames = inventory.filter(item => item.length > 5);`,
          validationKeywords: ["longNames", ".filter(", "item.length", "> 5"],
          hint: `The pattern is: const result = array.filter(item => condition). Here, the condition is item.length > 5. Each string has a .length property that tells you how many characters it has.`,
          explanation: `\`.filter()\` checked each item: "sword" (5 chars, not > 5, excluded), "shield" (6 chars, included), "potion" (6 chars, included), etc. The original \`inventory\` array is unchanged — \`.filter()\` always returns a brand new array. This "don't change the original" pattern is very important in modern JavaScript.`,
        },
        {
          instruction: `The last method is \`.map()\` — it creates a **new** array by **transforming** every item. Where \`.filter()\` picks which items to keep, \`.map()\` changes what each item looks like.\n\nTransform all items to uppercase:\n\`const upperItems = inventory.map(item => item.toUpperCase());\``,
          starterCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\ninventory.push("amulet");\n\nconst longNames = inventory.filter(item => item.length > 5);\n\n// Map all items to uppercase:\n`,
          expectedCode: `const inventory = ["sword", "shield", "potion", "armor", "scroll"];\n\ninventory.push("amulet");\n\nconst longNames = inventory.filter(item => item.length > 5);\n\nconst upperItems = inventory.map(item => item.toUpperCase());`,
          validationKeywords: ["upperItems", ".map(", "toUpperCase"],
          hint: `The pattern is: const result = array.map(item => transformation). Here, the transformation is item.toUpperCase() which converts any string to all capital letters.`,
          explanation: `\`.map()\` ran \`.toUpperCase()\` on every item, producing \`["SWORD", "SHIELD", "POTION", "ARMOR", "SCROLL", "AMULET"]\`. Again, the original array is untouched.\n\n\`.filter()\` and \`.map()\` are two of the most-used methods in all of JavaScript. You'll see them everywhere — rendering lists in React, processing API data, transforming user input. Master these and you're ahead of the game.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain what .filter() and .map() do conceptually",
          "Show the callback function pattern for array methods",
          "Suggest different item names for the inventory",
        ],
        studentMustDo: [
          "Create the inventory array with your own item names — not the ones from the solution",
          "Write the .filter() callback yourself and experiment with different conditions (length > 3, length > 7)",
          "Add a .reduce() call on your own to count the total character length of all items",
        ],
        mustExplain: [
          "What is the difference between .filter() and .map()?",
          "What does the callback function inside .filter() receive as its argument?",
          "Does .push() return a new array or modify the existing one?",
        ],
      },
    },
    {
      id: 4,
      title: "Object Crafting",
      briefing: `Objects group related data and behavior together using key-value pairs. If arrays are lists, objects are profiles — they describe a single thing with multiple attributes.\n\nconst car = {\n  brand: "Toyota",\n  year: 2024,\n  start() { return "Vroom!"; }\n};\n\n- Properties store data: car.brand is "Toyota"\n- Methods are functions inside objects: car.start() returns "Vroom!"\n- The this keyword inside a method refers to the object itself: this.brand means "the brand property of this object"\n\nYou access properties with dot notation: car.brand\nYou can add new properties anytime: car.color = "red"\n\nObjects can hold any type of value — strings, numbers, arrays, even other objects. This is how real data is structured.\n\nReal-world use: User profiles, product listings, API responses — almost all real data comes as objects. When you fetch data from a server, you get objects. JSON (the universal data format of the web) is literally JavaScript Object Notation.`,
      description:
        "Create a `player` object with properties: name (string), level (number), skills (array of strings), and a method called `introduce` that returns a string like \"I'm <name>, level <level>\". Then use dot notation to add a `guild` property.",
      hint: "Methods inside objects look like: introduce() { return `text ${this.name}`; }. Use this. to access sibling properties.",
      starterCode: `// 1. Create a player object with:
//    - name (string)
//    - level (number)
//    - skills (array of at least 2 strings)
//    - introduce() method that returns "I'm <name>, level <level>"


// 2. Add a guild property using dot notation
`,
      solution: `const player = {
  name: "Kira",
  level: 5,
  skills: ["JavaScript", "HTML"],
  introduce() {
    return \`I'm \${this.name}, level \${this.level}\`;
  },
};

player.guild = "Code Warriors";`,
      validationKeywords: ["player", "name", "level", "skills", "introduce", "this.", "guild"],
      xp: 100,
      tutorial: [
        {
          instruction: `An **object** groups related data together using **key-value pairs**. If arrays are lists, objects are profiles — they describe a single thing with multiple attributes.\n\nYou create an object with curly braces \`{}\`. Each property has a **key** (the name) and a **value** (the data), separated by a colon.\n\nCreate a player object with some properties:\n\`const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n};\``,
          starterCode: `// Create your player object below:\n`,
          expectedCode: `const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n};`,
          validationKeywords: ["const", "player", "name", "level", "skills"],
          hint: `Use curly braces and put each property on its own line: const player = { name: "Kira", level: 5, skills: ["JavaScript", "HTML"], };`,
          explanation: `You just created an object with three properties! \`player.name\` is \`"Kira"\`, \`player.level\` is \`5\`, and \`player.skills\` is an array. Notice how an object can hold any type of value — strings, numbers, even arrays. This is how real data is structured everywhere on the web.`,
        },
        {
          instruction: `Objects can also contain functions — when a function lives inside an object, it's called a **method**. Methods can access the object's own properties using the \`this\` keyword. Inside a method, \`this\` refers to "the object I belong to."\n\nAdd an \`introduce\` method to your player object. Place it after the skills property:\n\`introduce() {\n  return \\\`I'm \\\${this.name}, level \\\${this.level}\\\`;\n},\``,
          starterCode: `const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n  // Add your introduce method here:\n\n};\n`,
          expectedCode: `const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n  introduce() {\n    return \`I'm \${this.name}, level \${this.level}\`;\n  },\n};`,
          validationKeywords: ["introduce", "this.name", "this.level"],
          hint: `Inside the object (before the closing }), write: introduce() { return \`I'm \${this.name}, level \${this.level}\`; } — the method shorthand doesn't need the "function" keyword.`,
          explanation: `The method \`introduce()\` can access \`this.name\` and \`this.level\` because \`this\` points to the \`player\` object. When you call \`player.introduce()\`, it returns \`"I'm Kira, level 5"\`. The \`this\` keyword is essential in JavaScript — it lets methods work with their own object's data.`,
        },
        {
          instruction: `One of the great things about JavaScript objects is that you can **add new properties at any time** using dot notation. You don't have to define everything upfront.\n\nAdd a guild property to your player after the object is created:\n\`player.guild = "Code Warriors";\``,
          starterCode: `const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n  introduce() {\n    return \`I'm \${this.name}, level \${this.level}\`;\n  },\n};\n\n// Add a guild property using dot notation:\n`,
          expectedCode: `const player = {\n  name: "Kira",\n  level: 5,\n  skills: ["JavaScript", "HTML"],\n  introduce() {\n    return \`I'm \${this.name}, level \${this.level}\`;\n  },\n};\n\nplayer.guild = "Code Warriors";`,
          validationKeywords: ["player.guild", "="],
          hint: `After the object definition, write: player.guild = "Code Warriors"; — dot notation lets you add or change any property on an existing object.`,
          explanation: `Even though \`player\` was declared with \`const\`, you can still add properties to it — just like with arrays, \`const\` prevents reassignment of the variable, not modification of its contents. Dot notation (\`object.property\`) is the most common way to access and set properties. You'll use this pattern constantly when working with API data, user profiles, and app state.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain object literal syntax and methods",
          "Show how the `this` keyword works inside object methods",
          "Describe dot notation vs bracket notation for property access",
        ],
        studentMustDo: [
          "Create the player object with your own property values",
          "Add a second method (e.g., `levelUp`) that modifies the object's level property",
          "Intentionally break the `this` reference by extracting the method and calling it standalone — observe what happens",
        ],
        mustExplain: [
          "What does `this` refer to inside an object method?",
          "How do you add a new property to an existing object?",
          "What is the difference between a property and a method on an object?",
        ],
      },
    },
    {
      id: 5,
      title: "DOM Summoning",
      briefing: `The DOM (Document Object Model) is how JavaScript sees and interacts with your HTML page. The browser turns your HTML into a tree of objects that JavaScript can read and modify.\n\nTo grab an element from the page:\nconst btn = document.querySelector("#myButton");  // selects by CSS selector\n\nTo react when a user does something, use an event listener:\nbtn.addEventListener("click", () => {\n  // this code runs when the button is clicked\n});\n\nTo change what the user sees:\n- element.textContent = "New text"  — changes the visible text (safe, no HTML parsing)\n- element.innerHTML = "<b>Bold</b>" — changes the HTML inside (use carefully, can cause security issues)\n- element.classList.add("active")  — adds a CSS class to style the element\n- element.classList.remove("active") — removes a CSS class\n\nThe pattern is always: select an element, then do something to it or listen for something on it.\n\nReal-world use: Every interactive website uses DOM manipulation. Clicking buttons, showing notifications, updating counters, toggling dark mode — it is all JavaScript talking to the DOM.`,
      description:
        "Select a button element with querySelector. Add a click event listener that changes a paragraph's text content to \"Spell activated!\" and adds the CSS class \"active\" to it.",
      hint: "Use document.querySelector('#myBtn') to grab elements. Then element.addEventListener('click', () => { ... }) to listen. Change text with .textContent and add classes with .classList.add().",
      starterCode: `// HTML on the page:
// <button id="castBtn">Cast Spell</button>
// <p id="status">Waiting...</p>

// 1. Select the button and paragraph elements


// 2. Add a click event listener to the button that:
//    a. Changes the paragraph text to "Spell activated!"
//    b. Adds the class "active" to the paragraph
`,
      solution: `const btn = document.querySelector("#castBtn");
const status = document.querySelector("#status");

btn.addEventListener("click", () => {
  status.textContent = "Spell activated!";
  status.classList.add("active");
});`,
      validationKeywords: ["querySelector", "addEventListener", "click", "textContent", "classList.add"],
      xp: 100,
      tutorial: [
        {
          instruction: `The **DOM** (Document Object Model) is how JavaScript sees your HTML page. The browser reads your HTML and turns it into a tree of objects that JavaScript can interact with.\n\nTo grab an element from the page, you use \`document.querySelector()\` with a **CSS selector** — the same selectors you'd use in CSS. A \`#\` means "find by id."\n\nImagine the page has this HTML:\n\`<button id="castBtn">Cast Spell</button>\`\n\`<p id="status">Waiting...</p>\`\n\nSelect both elements:\n\`const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");\``,
          starterCode: `// HTML on the page:\n// <button id="castBtn">Cast Spell</button>\n// <p id="status">Waiting...</p>\n\n// Select the button and paragraph elements:\n`,
          expectedCode: `const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");`,
          validationKeywords: ["querySelector", "castBtn", "status"],
          hint: `Use document.querySelector("#id") to select elements by their id. The # symbol tells it to look for an id, just like in CSS.`,
          explanation: `You just "grabbed" two HTML elements and stored them in variables. Now JavaScript has a reference to that button and that paragraph — you can read their content, change their appearance, or listen for user interactions. This select-then-act pattern is the foundation of all DOM work.`,
        },
        {
          instruction: `Now let's make something happen when the user clicks the button. An **event listener** watches an element and runs a function (called a **callback**) when a specific event occurs.\n\nThe pattern is: \`element.addEventListener("eventName", callback)\`\n\nAdd a click listener to the button:\n\`btn.addEventListener("click", () => {\n\n});\`\n\nFor now the callback is empty — we'll fill it in the next step.`,
          starterCode: `const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");\n\n// Add a click event listener to the button:\n`,
          expectedCode: `const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");\n\nbtn.addEventListener("click", () => {\n\n});`,
          validationKeywords: ["addEventListener", "click", "=>"],
          hint: `Write: btn.addEventListener("click", () => { }); — the arrow function inside is the code that runs when the button is clicked.`,
          explanation: `The event listener is now watching the button. Whenever a user clicks it, the arrow function runs. "click" is just one of many events — there's also "mouseover", "keydown", "submit", and dozens more. This is how every interactive website works: listen for user actions, then respond.`,
        },
        {
          instruction: `Now let's fill in the callback to actually change the page. Two key DOM properties:\n\n- \`.textContent\` — sets the visible text of an element\n- \`.classList.add("className")\` — adds a CSS class to style the element\n\nInside your click listener, add these two lines:\n\`status.textContent = "Spell activated!";\nstatus.classList.add("active");\``,
          starterCode: `const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");\n\nbtn.addEventListener("click", () => {\n  // Change the paragraph text and add a CSS class:\n\n});\n`,
          expectedCode: `const btn = document.querySelector("#castBtn");\nconst status = document.querySelector("#status");\n\nbtn.addEventListener("click", () => {\n  status.textContent = "Spell activated!";\n  status.classList.add("active");\n});`,
          validationKeywords: ["textContent", "Spell activated", "classList.add", "active"],
          hint: `Inside the curly braces of the event listener, write: status.textContent = "Spell activated!"; and on the next line: status.classList.add("active");`,
          explanation: `You just built a complete interactive feature! When the button is clicked:\n1. The paragraph text changes from "Waiting..." to "Spell activated!"\n2. The "active" CSS class is added, which could trigger animations or style changes\n\nThis three-step pattern — **select elements, listen for events, manipulate the DOM** — is the heart of front-end development. Every button, form, dropdown, and modal on every website follows this exact pattern.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain querySelector syntax and CSS selectors",
          "Show the addEventListener pattern",
          "Describe common DOM properties like textContent and classList",
        ],
        studentMustDo: [
          "Write the querySelector selectors yourself using different selector types (id, class, tag)",
          "Add a second event (e.g., mouseover) that changes the paragraph's style",
          "Debug by selecting a non-existent element and handling the null case",
        ],
        mustExplain: [
          "What is the DOM and how does JavaScript interact with it?",
          "What is an event listener and when does its callback execute?",
          "What is the difference between textContent and innerHTML?",
        ],
      },
    },
  ],
  bossChallenge: {
    title: "The Todo Golem",
    briefing: `This is where everything comes together. Building a real app follows a pattern that you will use in every project from here on out:\n\n1. Store data — use an array of objects to hold your app's state\n   const tasks = [{ id: 1, text: "Learn JS", completed: false }];\n\n2. Render to DOM — write a function that reads the data and builds HTML\n   function render() { list.innerHTML = ""; tasks.forEach(t => { ... }); }\n\n3. Handle events — listen for user actions (clicks, input) and respond\n   btn.addEventListener("click", () => { addTask(input.value); });\n\n4. Update data — modify your data array based on user actions\n   function toggle(id) { task.completed = !task.completed; }\n\n5. Re-render — after any data change, call render() again to update the screen\n\nThis is the data-driven UI pattern. Your data is the single source of truth. The DOM is just a reflection of that data. When data changes, you re-render. This exact pattern is the foundation of React, Vue, and every modern framework.\n\nReal-world use: Every interactive web app — task managers, social feeds, dashboards — follows this cycle. Master it here and frameworks will make instant sense later.`,
    description:
      "Combine everything you've learned to build a dynamic Todo List. Create an array to store tasks, a function to add tasks, render them to the DOM, and handle click events to mark them complete.",
    starterCode: `// === THE TODO GOLEM ===
// Build a working Todo List using all your new skills!

// HTML available:
// <input id="taskInput" placeholder="New task..." />
// <button id="addBtn">Add Task</button>
// <ul id="taskList"></ul>

// 1. Create a tasks array to store task objects
//    Each task: { id, text, completed }


// 2. Write a function renderTasks() that:
//    - Clears the <ul>
//    - Loops through tasks and creates <li> elements
//    - Each <li> shows the task text
//    - Completed tasks should have class "completed"


// 3. Write a function addTask(text) that:
//    - Creates a new task object and pushes it to the array
//    - Calls renderTasks()


// 4. Write a function toggleTask(id) that:
//    - Finds the task by id and flips its completed property
//    - Calls renderTasks()


// 5. Add event listener to addBtn that:
//    - Reads the input value
//    - Calls addTask with that value
//    - Clears the input
`,
    solution: `const tasks = [];

function renderTasks() {
  const list = document.querySelector("#taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) {
      li.classList.add("completed");
    }
    li.addEventListener("click", () => toggleTask(task.id));
    list.appendChild(li);
  });
}

function addTask(text) {
  const task = { id: Date.now(), text, completed: false };
  tasks.push(task);
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
  }
  renderTasks();
}

const addBtn = document.querySelector("#addBtn");
const taskInput = document.querySelector("#taskInput");

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    addTask(text);
    taskInput.value = "";
  }
});`,
    validationKeywords: [
      "tasks",
      "renderTasks",
      "addTask",
      "toggleTask",
      "querySelector",
      "addEventListener",
      "push",
      "forEach",
      "createElement",
      "completed",
    ],
    xp: 500,
    portfolioProject: {
      title: "Hacker Terminal Simulator",
      description:
        "Build a standalone Hacker Terminal Simulator — a web app styled like a retro command-line terminal. Users type commands and the terminal responds with fake hacker output, ASCII art, and interactive text effects. This project proves you can use JavaScript fundamentals, DOM manipulation, arrays, objects, and event listeners in a real deployed application.",
      requirements: [
        "A dark-themed terminal UI with a blinking cursor and monospace font",
        "At least 5 custom commands (e.g., `help`, `hack`, `status`, `scan`, `clear`) stored in an object or map",
        "An input field that processes commands on Enter keypress",
        "Command history stored in an array — press Up arrow to cycle through previous commands",
        "A typing animation effect that outputs text character by character",
        "DOM manipulation to append each command and response to the terminal output area",
        "Deployed to Vercel (or similar) with a working public URL",
      ],
      deploymentInstructions:
        "Create a new project folder. Build the terminal using HTML, CSS, and vanilla JavaScript (no frameworks required). Deploy to Vercel by running `npx vercel` in the project directory or connecting a GitHub repo. Submit the live URL below.",
      xp: 1000,
    },
  },
};

// ============================================================
// Level 2 — The API Gateway
// ============================================================

const level2: Level = {
  id: 2,
  title: "The API Gateway",
  description:
    "Pass through the gateway to the outside world. Learn to communicate with servers, fetch data, and handle the unpredictable nature of network requests.",
  icon: "🌐",
  learningGoal:
    "Master fetch, async/await, JSON handling, error handling, and building real data-driven features.",
  realWorldExplanation:
    "Almost every modern web app talks to APIs. From loading user data to processing payments, API communication is the backbone of full-stack development. This is tested in every technical interview.",
  xpPerMission: 100,
  bossXp: 500,
  requiredXp: 500,
  referenceLinks: [
    { label: "MDN: Using Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch" },
    { label: "MDN: async/await", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises" },
    { label: "MDN: Working with JSON", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/JSON" },
    { label: "MDN: Error Handling (try...catch)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch" },
    { label: "JSONPlaceholder (Test API)", url: "https://jsonplaceholder.typicode.com/" },
  ],
  missions: [
    {
      id: 1,
      title: "First Contact",
      briefing: `What is an API? And What is fetch()?

An API (Application Programming Interface) is a way for programs to talk to each other over the internet. Think of it like a restaurant waiter — you (the browser) send a request (your order), the server (the kitchen) processes it, and sends back a response (your food).

fetch() is how JavaScript places that order. You give it a URL, and it goes out to the internet, knocks on that server's door, and brings back whatever data lives there.

Here's the key thing: fetch() doesn't give you the data immediately. It returns a Promise — basically a "receipt" that says "your data is coming." You use .then() to say "when the data arrives, do this with it":

  fetch("https://api.example.com/data")
    .then(response => response.json())  // Parse the raw response into usable JSON
    .then(data => console.log(data));   // Now you can use the actual data

The first .then() converts the raw response into JSON (JavaScript Object Notation — a data format you'll learn more about soon). The second .then() is where you actually work with your data. This chaining pattern is fundamental to working with APIs in JavaScript.`,
      description:
        "Use the fetch() API to make a GET request to 'https://jsonplaceholder.typicode.com/users/1'. Chain .then() to parse the JSON response and log the user's name to the console.",
      hint: "fetch() returns a Promise. Chain .then(response => response.json()) to parse, then another .then(data => ...) to use the data.",
      starterCode: `// 1. Use fetch() to GET data from the URL below
//    URL: "https://jsonplaceholder.typicode.com/users/1"

// 2. Parse the response as JSON

// 3. Log the user's name to the console
`,
      solution: `fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(data => {
    console.log(data.name);
  });`,
      validationKeywords: ["fetch", ".then", "response.json()", "console.log"],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's make your first API call! The fetch() function sends a request to a URL — like typing an address into your browser, but from code.

Type this to fetch data about a user:

  fetch("https://jsonplaceholder.typicode.com/users/1")

That's it for now — just the fetch call. This sends a request out to the internet and gets back a Promise (a "receipt" that says your data is on the way).`,
          starterCode: `// Make your first API call!\n`,
          expectedCode: `fetch("https://jsonplaceholder.typicode.com/users/1")`,
          validationKeywords: ["fetch", "jsonplaceholder", "users/1"],
          hint: `Type: fetch("https://jsonplaceholder.typicode.com/users/1")`,
          explanation: `You just sent a request to a real API! fetch() reached out to jsonplaceholder.typicode.com and asked for user number 1. But we are not doing anything with the response yet — the data came back, but we ignored it. Let's fix that in the next step.`,
        },
        {
          instruction: `fetch() returns a Promise, and the data that comes back is in a raw format. We need to convert it to JSON (a format JavaScript can work with) by chaining .then() onto our fetch call.

Add this after your fetch:

  .then(response => response.json())

This says: "when the response arrives, convert it from raw data into a usable JavaScript object."`,
          starterCode: `fetch("https://jsonplaceholder.typicode.com/users/1")
// Chain .then() to convert the response to JSON\n`,
          expectedCode: `fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())`,
          validationKeywords: [".then", "response", "response.json()"],
          hint: `After your fetch, on the next line add: .then(response => response.json())`,
          explanation: `Nice! The .then() method runs a function when the Promise resolves (when the data arrives). response.json() converts the raw HTTP response into a JavaScript object we can actually use. But we still need one more .then() to DO something with that data.`,
        },
        {
          instruction: `Now chain one more .then() to actually use the data. This one receives the parsed JSON object, and we will log the user's name:

  .then(data => {
    console.log(data.name);
  })

The data object has properties like name, email, and phone. We are accessing data.name to print just the name.`,
          starterCode: `fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
// Chain another .then() to log the user's name\n`,
          expectedCode: `fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(data => {
    console.log(data.name);
  })`,
          validationKeywords: [".then", "data", "console.log", "data.name"],
          hint: `Add another .then(): .then(data => { console.log(data.name); })`,
          explanation: `You just completed the full fetch chain! Here is what happened: (1) fetch() sent a request to the API, (2) the first .then() converted the raw response to JSON, (3) the second .then() used the data and logged the name. This fetch-then-then pattern is the foundation of working with APIs in JavaScript.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain what fetch() returns and how Promises work",
          "Show the .then() chaining pattern",
          "Describe what response.json() does",
        ],
        studentMustDo: [
          "Type the entire fetch chain by hand — do not copy-paste",
          "Change the endpoint to fetch a different user (user/2, user/3) and observe the different data",
          "Add a .catch() block to handle network errors",
        ],
        mustExplain: [
          "What is a Promise and why does fetch() return one?",
          "Why do you need to call response.json() separately?",
          "What happens if the network request fails?",
        ],
      },
    },
    {
      id: 2,
      title: "Async Incantation",
      briefing: `What is async/await?

In Mission 1, you used .then() chains to handle Promises. It works, but it can get messy when you have many steps. async/await is syntactic sugar — it does the exact same thing under the hood, but makes your code read like normal, top-to-bottom code.

Here's the before and after:

  // BEFORE: .then() chains
  fetch("https://api.example.com/data")
    .then(response => response.json())
    .then(data => console.log(data));

  // AFTER: async/await
  async function getData() {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    console.log(data);
  }

The "async" keyword before a function tells JavaScript: "this function will use await inside it." The "await" keyword pauses execution on that line until the Promise resolves — so you get the actual value instead of a Promise object.

Important: await can ONLY be used inside an async function. And async functions always return a Promise, so you still call them with .then() or await from another async function. Every professional codebase uses async/await — it's the modern standard for handling asynchronous operations.`,
      description:
        "Rewrite a fetch call using async/await. Create an async function called `getUser` that fetches a user from 'https://jsonplaceholder.typicode.com/users/1', awaits the JSON, and returns the user object.",
      hint: "Mark the function with `async`, then use `const response = await fetch(url)` and `const data = await response.json()`.",
      starterCode: `// 1. Create an async function called getUser
// 2. Inside, use await to fetch from the URL
//    URL: "https://jsonplaceholder.typicode.com/users/1"
// 3. Use await to parse the JSON
// 4. Return the user object


// 5. Call getUser() and log the result
`,
      solution: `async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();
  return data;
}

getUser().then(user => console.log(user));`,
      validationKeywords: ["async", "await", "fetch", "getUser", "response.json()"],
      xp: 100,
      tutorial: [
        {
          instruction: `The .then() chains from Mission 1 work, but they can get hard to read. async/await does the exact same thing but makes your code look like normal, top-to-bottom code.

Start by writing an async function — the "async" keyword tells JavaScript this function will do something that takes time:

  async function getUser() {`,
          starterCode: `// Rewrite fetch using async/await\n`,
          expectedCode: `async function getUser() {`,
          validationKeywords: ["async", "function", "getUser"],
          hint: `Type: async function getUser() {`,
          explanation: `The "async" keyword before a function is a signal to JavaScript: "this function will use await inside it, and it will return a Promise." Without async, you cannot use await. It is like putting on safety gear before doing something that takes time.`,
        },
        {
          instruction: `Now inside the function, use "await" to pause until the data arrives. Without await, fetch() gives you a Promise object instead of the actual data. With await, it waits and gives you the real response.

Add these two lines inside your function:

  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();

Each "await" pauses on that line until the operation finishes.`,
          starterCode: `async function getUser() {
  // Use await to fetch the data
  // Use await to parse the JSON
}\n`,
          expectedCode: `async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();
}`,
          validationKeywords: ["await", "fetch", "response.json()", "const response", "const data"],
          hint: `Inside the function, write: const response = await fetch("https://jsonplaceholder.typicode.com/users/1"); then const data = await response.json();`,
          explanation: `See how much cleaner this reads compared to .then() chains? Each line runs in order: first we fetch, then we parse. The await keyword makes JavaScript wait for each Promise to resolve before moving to the next line. No nesting, no chaining — just straight, readable code.`,
        },
        {
          instruction: `Now let's return the data from the function and call it. Add "return data;" inside the function.

Then, after the closing brace, call the function:

  getUser().then(user => console.log(user));

Remember: async functions always return a Promise, so we use .then() to get the result when calling from outside.`,
          starterCode: `async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();
  // Return the data
}

// Call getUser() and log the result\n`,
          expectedCode: `async function getUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const data = await response.json();
  return data;
}

getUser().then(user => console.log(user));`,
          validationKeywords: ["return", "data", "getUser()", ".then", "console.log"],
          hint: `Add "return data;" inside the function, then after the function write: getUser().then(user => console.log(user));`,
          explanation: `You just rewrote a fetch call using async/await! The code does exactly the same thing as the .then() chain from Mission 1, but it reads like normal top-to-bottom code. async/await is the modern standard — almost every professional codebase uses it instead of raw .then() chains.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain async/await syntax and how it relates to Promises",
          "Show how to convert .then() chains into async/await",
          "Describe what the `await` keyword does under the hood",
        ],
        studentMustDo: [
          "Convert the .then() version from Mission 1 into async/await yourself",
          "Add error handling with try/catch to the async function",
          "Call the function and log specific properties from the returned user object",
        ],
        mustExplain: [
          "How does async/await relate to Promises? Is it just syntax sugar?",
          "What happens if you forget the `await` keyword before fetch()?",
          "Why must a function be marked `async` to use `await` inside it?",
        ],
      },
    },
    {
      id: 3,
      title: "JSON Decryption",
      briefing: `What is JSON and How Do You Work With It?

JSON (JavaScript Object Notation) is the universal language of data on the web. When an API sends you data, it almost always arrives as JSON — a text format that looks like JavaScript objects and arrays:

  { "name": "Leanne", "age": 28, "city": "London" }

When you call response.json(), you're converting that raw text into a real JavaScript object you can work with. But here's the thing — APIs often send you WAY more data than you need. A list of 100 posts when you only want 5. Objects with 20 properties when you only care about 2.

That's where .slice() and .map() come in — your data transformation toolkit:

  const posts = await response.json();        // Get all 100 posts
  const firstFive = posts.slice(0, 5);        // Grab just the first 5
  const simplified = firstFive.map(post => ({  // Reshape each one
    title: post.title,
    bodyPreview: post.body.substring(0, 50)
  }));

.slice(start, end) cuts out a portion of an array without changing the original. .map() transforms every item in an array and returns a new array with the results. Together, they let you take raw API data and reshape it into exactly what your app needs. This "fetch, filter, transform" pattern is something you'll use in virtually every web application.`,
      description:
        "Fetch a list of posts from 'https://jsonplaceholder.typicode.com/posts'. Extract only the first 5 posts using .slice(). Then map them into a simpler format: an array of objects with just `title` and `bodyPreview` (first 50 characters of body).",
      hint: "Use .slice(0, 5) to get the first 5 items. Use .map() to transform each post: { title: post.title, bodyPreview: post.body.substring(0, 50) }.",
      starterCode: `// 1. Create an async function called getTopPosts

// 2. Fetch all posts from:
//    "https://jsonplaceholder.typicode.com/posts"

// 3. Slice the first 5 posts

// 4. Map them into objects with only:
//    - title (the original title)
//    - bodyPreview (first 50 characters of body)

// 5. Return the simplified array
`,
      solution: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  const topFive = posts.slice(0, 5);

  const simplified = topFive.map(post => ({
    title: post.title,
    bodyPreview: post.body.substring(0, 50),
  }));

  return simplified;
}

getTopPosts().then(posts => console.log(posts));`,
      validationKeywords: ["async", "await", "fetch", "slice", ".map(", "title", "bodyPreview", "substring"],
      xp: 100,
      tutorial: [
        {
          instruction: `APIs often return lists of items. Let's fetch a list of posts — the URL returns an array of 100 post objects.

Write an async function that fetches the posts:

  async function getTopPosts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
  }

This is the same fetch pattern from Mission 2, but this time we are getting an array instead of a single object.`,
          starterCode: `// Fetch and transform a list of posts\n`,
          expectedCode: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
}`,
          validationKeywords: ["async", "function", "getTopPosts", "await", "fetch", "posts"],
          hint: `Write: async function getTopPosts() { const response = await fetch("https://jsonplaceholder.typicode.com/posts"); const posts = await response.json(); }`,
          explanation: `You fetched an array of 100 posts from the API! But 100 posts is way more than we need. APIs often give you more data than you want — that is why we need to learn how to extract just the portion we care about.`,
        },
        {
          instruction: `We have 100 posts but only want the first 5. The .slice(start, end) method extracts a portion of an array without changing the original.

Add this line after const posts:

  const topFive = posts.slice(0, 5);

.slice(0, 5) means "start at index 0, stop before index 5" — giving us exactly 5 items.`,
          starterCode: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  // Slice the first 5 posts
}\n`,
          expectedCode: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  const topFive = posts.slice(0, 5);
}`,
          validationKeywords: ["slice", "0", "5", "topFive"],
          hint: `Add: const topFive = posts.slice(0, 5);`,
          explanation: `Now we have just 5 posts instead of 100. .slice() is non-destructive — it creates a new array and leaves the original untouched. This is important because you might need the full list later. The pattern of "fetch everything, then extract what you need" is very common in web development.`,
        },
        {
          instruction: `Each post has lots of properties we do not need. Let's use .map() to transform each post into a simpler format with just a title and a preview of the body.

Add this after topFive, then return the result:

  const simplified = topFive.map(post => ({
    title: post.title,
    bodyPreview: post.body.substring(0, 50),
  }));

  return simplified;

.map() takes each item, runs a function on it, and returns a new array with the results.`,
          starterCode: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  const topFive = posts.slice(0, 5);
  // Map each post into a simpler format
  // Return the result
}\n`,
          expectedCode: `async function getTopPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();
  const topFive = posts.slice(0, 5);
  const simplified = topFive.map(post => ({
    title: post.title,
    bodyPreview: post.body.substring(0, 50),
  }));
  return simplified;
}`,
          validationKeywords: [".map", "title", "bodyPreview", "substring", "return"],
          hint: `Add: const simplified = topFive.map(post => ({ title: post.title, bodyPreview: post.body.substring(0, 50) })); then return simplified;`,
          explanation: `You just learned the "fetch, filter, transform" pattern! (1) Fetch raw data from an API, (2) slice out the portion you need, (3) map it into the shape your app wants. This pattern is used in virtually every web application that works with API data. You took 100 complex post objects and turned them into 5 clean, simple ones.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain .slice() and .map() in the context of API data",
          "Show how to extract and reshape nested JSON properties",
          "Describe the difference between .substring() and .slice() on strings",
        ],
        studentMustDo: [
          "Change the slice to get posts 5-10 instead of 0-5",
          "Add a third property to the mapped output (e.g., `id` or `titleLength`)",
          "Log the results and verify the data shape matches what you expect",
        ],
        mustExplain: [
          "What does .slice(0, 5) do and is it inclusive or exclusive of the end index?",
          "How does .map() differ from .forEach() — what does each return?",
          "Why is it useful to reshape API data into a simpler format?",
        ],
      },
    },
    {
      id: 4,
      title: "Error Ward",
      briefing: `Why Error Handling Matters (and How try/catch Works)

In the real world, things go wrong constantly. The network drops. The server crashes. The user types garbage into an input field. If your code doesn't handle these failures, your entire app breaks and the user sees nothing — or worse, a cryptic error.

try/catch is JavaScript's safety net. You wrap the "risky" code in try, and if anything goes wrong, execution jumps to catch instead of crashing:

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Server returned " + response.status);
    }
    const data = await response.json();
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }

Here's a crucial detail: fetch() only throws an error if the network itself fails (no internet, DNS error, etc.). If the server responds with a 404 or 500 error, fetch() still "succeeds" — it just gives you a response where response.ok is false. That's why you need to check response.ok yourself and manually throw if something is wrong.

The pattern is: throw errors when you detect problems, catch them where you can handle them gracefully (show a message, retry, use fallback data). Professional code ALWAYS has error handling around network requests.`,
      description:
        "Add proper error handling to an API call. Use try/catch around your fetch. Check if the response is ok (response.ok). If not, throw an error. Catch all errors and display a user-friendly message.",
      hint: "Wrap your await calls in try { ... } catch (error) { ... }. Check response.ok before parsing JSON — if it's false, throw new Error('Request failed').",
      starterCode: `// 1. Create an async function called safeFetch that takes a url parameter

// 2. Use try/catch for error handling

// 3. Inside try:
//    - Fetch the url
//    - Check if response.ok is false — if so, throw an Error
//    - Parse and return the JSON

// 4. Inside catch:
//    - Log the error message
//    - Return null

// 5. Test with a valid URL and an invalid one
`,
      solution: `async function safeFetch(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return null;
  }
}

// Test with valid URL
safeFetch("https://jsonplaceholder.typicode.com/users/1")
  .then(data => console.log("Success:", data));

// Test with invalid URL
safeFetch("https://jsonplaceholder.typicode.com/invalid")
  .then(data => console.log("Result:", data));`,
      validationKeywords: ["async", "await", "try", "catch", "response.ok", "throw", "Error", "safeFetch"],
      xp: 100,
      tutorial: [
        {
          instruction: `In the real world, network requests can fail — the internet drops, the server crashes, or the URL is wrong. try/catch is JavaScript's safety net for handling these failures.

Wrap a fetch call inside try/catch:

  async function safeFetch(url) {
    try {
      const response = await fetch(url);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Fetch failed:", error.message);
    }
  }

If anything inside "try" throws an error, execution jumps straight to "catch" instead of crashing your app.`,
          starterCode: `// Build a safe fetch function with error handling\n`,
          expectedCode: `async function safeFetch(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}`,
          validationKeywords: ["async", "safeFetch", "try", "catch", "error", "await", "fetch"],
          hint: `Write an async function safeFetch(url) with try { ... fetch and parse ... } catch (error) { console.error("Fetch failed:", error.message); }`,
          explanation: `Your code is now crash-proof for network failures! If the internet drops or the server is down, your app will log an error message instead of breaking completely. But there is a sneaky problem we still need to handle — fetch() does NOT throw an error for HTTP errors like 404 (Not Found). Let's fix that next.`,
        },
        {
          instruction: `Here is the tricky part: fetch() only throws if the network itself fails. If the server responds with a 404 (not found) or 500 (server error), fetch() considers that a "successful" request — it got a response, just not a good one.

We need to check response.ok ourselves. Add this right after the fetch, before response.json():

  if (!response.ok) {
    throw new Error(\`HTTP error! Status: \${response.status}\`);
  }

"throw" creates an error on purpose, which sends execution to the catch block.`,
          starterCode: `async function safeFetch(url) {
  try {
    const response = await fetch(url);
    // Check if response is ok — if not, throw an error
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}\n`,
          expectedCode: `async function safeFetch(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}`,
          validationKeywords: ["response.ok", "throw", "new Error", "response.status"],
          hint: `After const response = await fetch(url); add: if (!response.ok) { throw new Error("HTTP error! Status: " + response.status); }`,
          explanation: `Now your function catches BOTH types of failures: network errors (no internet) AND HTTP errors (404, 500, etc.). The throw keyword creates an error intentionally, which immediately jumps to catch. This is a critical pattern — without checking response.ok, your code would silently proceed with bad data from a 404 response.`,
        },
        {
          instruction: `Let's complete the pattern by returning null on error (so the caller knows something went wrong) and testing with both a valid and invalid URL.

Add "return null;" at the end of the catch block. Then test your function:

  safeFetch("https://jsonplaceholder.typicode.com/users/1")
    .then(data => console.log("Success:", data));

  safeFetch("https://jsonplaceholder.typicode.com/invalid")
    .then(data => console.log("Result:", data));`,
          starterCode: `async function safeFetch(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    // Return null so the caller knows it failed
  }
}

// Test with a valid URL and an invalid one\n`,
          expectedCode: `async function safeFetch(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return null;
  }
}

safeFetch("https://jsonplaceholder.typicode.com/users/1")
  .then(data => console.log("Success:", data));

safeFetch("https://jsonplaceholder.typicode.com/invalid")
  .then(data => console.log("Result:", data));`,
          validationKeywords: ["return null", "safeFetch", "console.log"],
          hint: `Add "return null;" in the catch block. Then call safeFetch with a valid and invalid URL, using .then() to log the results.`,
          explanation: `You now have the complete error-safe fetch pattern! On success: return the data. On failure: log the error and return null. The caller can check if the result is null to know if something went wrong. Professional code ALWAYS has error handling around network requests — this pattern will serve you in every project you build.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain try/catch syntax and error flow",
          "Show how to check response.ok and throw custom errors",
          "Describe common HTTP status codes (404, 500, etc.)",
        ],
        studentMustDo: [
          "Write the try/catch block yourself without copying",
          "Test with a deliberately invalid URL and verify your error handling catches it",
          "Add a custom error message that includes the HTTP status code",
        ],
        mustExplain: [
          "Why is response.ok not the same as the fetch() not throwing an error?",
          "What is the difference between throwing an error and logging it?",
          "When would a fetch() call actually throw vs return a non-ok response?",
        ],
      },
    },
    {
      id: 5,
      title: "Data Fetcher Assembly",
      briefing: `Factory Functions, Closures, and Building Reusable Tools

A factory function is a function that creates and returns an object. Instead of writing the same fetch logic over and over, you build a tool once that can be reused everywhere:

  function createFetcher(baseUrl) {
    return {
      async get(endpoint) {
        const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
        return response.json();
      }
    };
  }
  const api = createFetcher("https://api.example.com");
  const user = await api.get("users/1");  // Fetches https://api.example.com/users/1

Notice something interesting: after createFetcher finishes running, the baseUrl variable should be "gone" — but the get() method still has access to it. This is a closure. Inner functions remember the variables from the scope where they were created, even after that outer function has finished.

Template literals (the backtick strings with \${}) let you build URLs dynamically by combining the base URL with whatever endpoint is passed in. This is how real apps work — you configure an API client once with the base URL, then make calls to specific endpoints without repeating yourself.

This pattern is everywhere in professional codebases. Libraries like Axios, API wrappers, and SDK clients all use factory functions with closures to create clean, reusable interfaces.`,
      description:
        "Build a reusable `createFetcher` function that returns an object with methods: `get(endpoint)` and `getAll(endpoint)`. It should accept a baseUrl and automatically prepend it to endpoints. Both methods use async/await with error handling.",
      hint: "Return an object with methods from your function. Each method should combine baseUrl + endpoint: `${baseUrl}/${endpoint}`. Include try/catch in each method.",
      starterCode: `// 1. Create a function called createFetcher that takes baseUrl

// 2. Return an object with:
//    - get(endpoint): fetches baseUrl/endpoint, returns single item
//    - getAll(endpoint): fetches baseUrl/endpoint, returns array

// 3. Both methods should:
//    - Use async/await
//    - Have try/catch error handling
//    - Return null on error

// 4. Create an instance:
//    const api = createFetcher("https://jsonplaceholder.typicode.com");
//    Then test: api.get("users/1") and api.getAll("posts")
`,
      solution: `function createFetcher(baseUrl) {
  return {
    async get(endpoint) {
      try {
        const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        return data;
      } catch (error) {
        console.error("GET error:", error.message);
        return null;
      }
    },

    async getAll(endpoint) {
      try {
        const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        return data;
      } catch (error) {
        console.error("GET ALL error:", error.message);
        return null;
      }
    },
  };
}

const api = createFetcher("https://jsonplaceholder.typicode.com");

api.get("users/1").then(user => console.log(user));
api.getAll("posts").then(posts => console.log(posts.length));`,
      validationKeywords: ["createFetcher", "baseUrl", "async", "await", "get", "getAll", "try", "catch", "fetch"],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's build a factory function — a function that creates and returns an object. This is how professional developers build reusable tools.

Write a function called createFetcher that takes a baseUrl parameter and returns an empty object for now:

  function createFetcher(baseUrl) {
    return { };
  }

This pattern lets you configure something once (the base URL) and reuse it everywhere.`,
          starterCode: `// Build a reusable API fetcher tool\n`,
          expectedCode: `function createFetcher(baseUrl) {
  return { };
}`,
          validationKeywords: ["function", "createFetcher", "baseUrl", "return"],
          hint: `Write: function createFetcher(baseUrl) { return { }; }`,
          explanation: `You just wrote a factory function! It takes a baseUrl and returns an object. Right now the object is empty, but we are about to fill it with useful methods. The key idea: the function creates a customized tool each time you call it.`,
        },
        {
          instruction: `Now let's add an async get(endpoint) method inside the returned object. This method will combine the baseUrl with the endpoint to build a full URL, then fetch and return the data.

The magic here is closures — the get() method "remembers" the baseUrl even after createFetcher has finished running. Add this method inside the return { } object:

  async get(endpoint) {
    const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
    const data = await response.json();
    return data;
  }`,
          starterCode: `function createFetcher(baseUrl) {
  return {
    // Add the get method here
  };
}\n`,
          expectedCode: `function createFetcher(baseUrl) {
  return {
    async get(endpoint) {
      const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
      const data = await response.json();
      return data;
    },
  };
}`,
          validationKeywords: ["async", "get", "endpoint", "await", "fetch", "baseUrl"],
          hint: `Inside the return { }, write: async get(endpoint) { const response = await fetch(baseUrl + "/" + endpoint); const data = await response.json(); return data; }`,
          explanation: `This is a closure in action! The get() method uses baseUrl, which was passed to the outer function. Even after createFetcher finishes running, get() still has access to baseUrl. Template literals build the full URL dynamically by combining the base with the endpoint.`,
        },
        {
          instruction: `Now add a getAll(endpoint) method (same pattern as get) and then create an instance to test your factory. After the function, write:

  const api = createFetcher("https://jsonplaceholder.typicode.com");
  api.get("users/1").then(user => console.log(user));

This shows the power of the pattern — you configure the base URL once, then make clean calls to any endpoint.`,
          starterCode: `function createFetcher(baseUrl) {
  return {
    async get(endpoint) {
      const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
      const data = await response.json();
      return data;
    },
    // Add getAll method here
  };
}

// Create an instance and test it\n`,
          expectedCode: `function createFetcher(baseUrl) {
  return {
    async get(endpoint) {
      const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
      const data = await response.json();
      return data;
    },
    async getAll(endpoint) {
      const response = await fetch(\`\${baseUrl}/\${endpoint}\`);
      const data = await response.json();
      return data;
    },
  };
}

const api = createFetcher("https://jsonplaceholder.typicode.com");
api.get("users/1").then(user => console.log(user));`,
          validationKeywords: ["getAll", "createFetcher", "const api"],
          hint: `Add getAll with the same pattern as get, then below the function write: const api = createFetcher("https://jsonplaceholder.typicode.com"); and api.get("users/1").then(user => console.log(user));`,
          explanation: `You just built a reusable API utility! You can create multiple fetchers for different APIs — each one remembers its own baseUrl through closures. This is exactly how libraries like Axios work under the hood. Factory functions + closures = powerful, reusable tools.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the factory function pattern and why it returns an object",
          "Show how closures capture the baseUrl variable",
          "Describe how to structure reusable API utilities",
        ],
        studentMustDo: [
          "Implement both the get() and getAll() methods from scratch",
          "Add a third method (e.g., `post(endpoint, body)`) to the returned object",
          "Test the fetcher with at least two different endpoints",
        ],
        mustExplain: [
          "What is a closure and how does createFetcher use one?",
          "Why is returning an object with methods useful compared to standalone functions?",
          "How does template literal string interpolation build the full URL?",
        ],
      },
    },
  ],
  bossChallenge: {
    title: "The Weather Oracle",
    briefing: `Putting It All Together: The Full API Pattern

Every real web application that works with data follows the same core pattern. You've learned each piece separately — now it's time to combine them into something that actually works like a real app:

  User Input -> Fetch Data -> Process Response -> Render to DOM -> Handle Errors

Here's how each skill you've learned fits in:
- fetch() + async/await: Getting data from an API based on what the user wants
- response.json() + .map()/.slice(): Parsing and transforming the raw data into what you need
- try/catch + response.ok: Gracefully handling everything that can go wrong
- DOM manipulation: Displaying the results so the user actually sees something

The flow in code looks like this:

  searchBtn.addEventListener("click", async () => {
    try {
      const city = input.value;                    // 1. Get user input
      const data = await fetchWeather(city);        // 2. Fetch data
      renderWeather(data);                          // 3. Render to DOM
    } catch (error) {
      showError(error.message);                     // 4. Handle errors
    }
  });

This is the pattern behind every search page, every dashboard, every app that shows data from a server. Master this and you understand how the modern web works.`,
    description:
      "Build a weather dashboard! Create an async function that fetches weather data, handles errors gracefully, parses the JSON, and renders a clean display to the DOM showing city name, temperature, and conditions.",
    starterCode: `// === THE WEATHER ORACLE ===
// Build a Weather Dashboard using everything from this level!

// HTML available:
// <input id="cityInput" placeholder="Enter city..." />
// <button id="searchBtn">Search</button>
// <div id="weatherDisplay"></div>
// <p id="errorMsg"></p>

// NOTE: Real weather apps use APIs like OpenWeatherMap or WeatherAPI.
// This exercise uses MOCK data to practice the fetch/render pattern.
// The goal is learning async flow + DOM rendering, not the actual API.

// 1. Create a mock weather fetcher:
//    async function fetchWeather(city) that:
//    - Simulates an API call (use the structure below)
//    - Has try/catch error handling
//    - Throws if city is empty

// 2. Create a function renderWeather(data) that:
//    - Selects #weatherDisplay
//    - Sets innerHTML with city name, temp, and condition

// 3. Create a function showError(message) that:
//    - Displays error message in #errorMsg

// 4. Add event listener to searchBtn that:
//    - Gets city from input
//    - Calls fetchWeather
//    - Calls renderWeather or showError
`,
    solution: `async function fetchWeather(city) {
  try {
    if (!city || city.trim() === "") {
      throw new Error("Please enter a city name");
    }

    const response = await fetch(
      \`https://jsonplaceholder.typicode.com/users/1\`
    );

    if (!response.ok) {
      throw new Error(\`Weather data not found for \${city}\`);
    }

    const raw = await response.json();

    // MOCK DATA: In a real app, you'd parse the actual API response.
    // We're simulating to practice the pattern without needing an API key.
    const weatherData = {
      city: city,
      temperature: Math.round(Math.random() * 35 + 5),
      condition: ["Sunny", "Cloudy", "Rainy", "Windy"][
        Math.floor(Math.random() * 4)
      ],
      humidity: Math.round(Math.random() * 60 + 30),
    };

    return weatherData;
  } catch (error) {
    throw error;
  }
}

function renderWeather(data) {
  const display = document.querySelector("#weatherDisplay");
  display.innerHTML = \`
    <h2>\${data.city}</h2>
    <p>Temperature: \${data.temperature}°C</p>
    <p>Condition: \${data.condition}</p>
    <p>Humidity: \${data.humidity}%</p>
  \`;
}

function showError(message) {
  const errorEl = document.querySelector("#errorMsg");
  errorEl.textContent = message;
}

const searchBtn = document.querySelector("#searchBtn");
const cityInput = document.querySelector("#cityInput");

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  const errorEl = document.querySelector("#errorMsg");
  errorEl.textContent = "";

  try {
    const data = await fetchWeather(city);
    renderWeather(data);
  } catch (error) {
    showError(error.message);
  }
});`,
    validationKeywords: [
      "fetchWeather",
      "renderWeather",
      "showError",
      "async",
      "await",
      "try",
      "catch",
      "querySelector",
      "addEventListener",
      "innerHTML",
      "throw",
    ],
    xp: 500,
    portfolioProject: {
      title: "OSINT Dashboard",
      description:
        "Build a standalone OSINT (Open Source Intelligence) Dashboard — a web app that fetches and displays data from at least two public APIs. Users should be able to search or filter the data and see it rendered in a clean dashboard layout. This project proves you can work with async/await, error handling, JSON parsing, and DOM rendering using real API data.",
      requirements: [
        "Fetch data from at least 2 different public APIs (e.g., GitHub users API, REST Countries, JSONPlaceholder, OpenWeather with free key)",
        "A search or filter input that narrows down displayed results",
        "Proper error handling with user-friendly error messages for failed requests",
        "Loading states shown while data is being fetched",
        "Data displayed in a card or grid layout with at least 3 data points per item",
        "Use async/await with try/catch for all API calls",
        "Deployed to Vercel (or similar) with a working public URL",
      ],
      deploymentInstructions:
        "Create a new project folder. Build the dashboard using HTML, CSS, and vanilla JavaScript (or a framework if you prefer). Use free public APIs that don't require authentication or get a free API key where needed. Deploy to Vercel and submit the live URL below.",
      xp: 1000,
    },
  },
};

// ============================================================
// Level 3 — The Data Vault
// ============================================================

const level3: Level = {
  id: 3,
  title: "The Data Vault",
  description:
    "Descend into the Data Vault where information is stored, queried, and guarded. Learn to wield SQL and Supabase to manage persistent data.",
  icon: "🗄️",
  learningGoal:
    "Learn SQL fundamentals, CRUD operations, filtering, sorting, and how to use Supabase as a backend database.",
  realWorldExplanation:
    "Every application needs to store data. Whether it's user accounts, products, or messages — databases are the backbone. SQL knowledge is essential for backend work, debugging, and data analysis on the job.",
  xpPerMission: 100,
  bossXp: 500,
  requiredXp: 1000,
  referenceLinks: [
    { label: "SQL Tutorial (W3Schools)", url: "https://www.w3schools.com/sql/" },
    { label: "Supabase Docs: Database", url: "https://supabase.com/docs/guides/database/overview" },
    { label: "Supabase Docs: JavaScript Client", url: "https://supabase.com/docs/reference/javascript/select" },
    { label: "Supabase Docs: Insert/Update/Delete", url: "https://supabase.com/docs/reference/javascript/insert" },
    { label: "PostgreSQL Official Docs", url: "https://www.postgresql.org/docs/current/tutorial.html" },
  ],
  missions: [
    {
      id: 1,
      title: "SELECT Spell",
      briefing: `What is SQL? And What Does SELECT Do?\n\nSQL (Structured Query Language) is the language you use to talk to databases. If a database is where your app stores its data, SQL is how you ask questions about that data and tell it what to change.\n\nThink of a database table like a spreadsheet. Each row is a record (one user, one quest, one product). Each column is a field (name, email, xp). SQL lets you query these tables to get exactly the data you need.\n\nSELECT is the most common SQL command — it reads data from a table:\n\n  SELECT * FROM users;           -- Get ALL columns from the users table\n  SELECT name, email FROM users; -- Get only specific columns\n  SELECT * FROM users WHERE xp > 100; -- Filter: only rows where xp is above 100\n\nThe * wildcard means "all columns." WHERE acts like a filter — it checks each row and only returns the ones that match your condition. You can use =, >, <, >=, <=, and != to compare values.\n\nReal-world use: Every app with data uses SELECT — showing a user's profile, listing products in a store, displaying search results. It's the foundation of reading data from any database.`,
      description:
        "Write SQL SELECT queries to read data. Select all columns from a `quests` table, then select only `title` and `xp` columns, then select with a WHERE clause for quests with xp > 100.",
      hint: "SELECT * FROM table_name gets everything. SELECT col1, col2 picks specific columns. WHERE filters rows: SELECT * FROM quests WHERE xp > 100.",
      starterCode: `-- Quest 1: Select ALL columns from the quests table


-- Quest 2: Select only the title and xp columns from quests


-- Quest 3: Select all quests where xp is greater than 100
`,
      solution: `-- Quest 1: Select ALL columns from the quests table
SELECT * FROM quests;

-- Quest 2: Select only the title and xp columns from quests
SELECT title, xp FROM quests;

-- Quest 3: Select all quests where xp is greater than 100
SELECT * FROM quests WHERE xp > 100;`,
      validationKeywords: ["SELECT", "FROM", "quests", "WHERE", "xp", "title"],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's learn to read data from a database! The SELECT command tells the database "give me data." The * symbol means "all columns" — every piece of info in the table. FROM tells it which table to look in. Try writing a query that selects ALL columns from the quests table.`,
          starterCode: `-- Write a SELECT query to get ALL columns from the quests table\n`,
          expectedCode: `SELECT * FROM quests;`,
          validationKeywords: ["SELECT", "*", "FROM", "quests"],
          hint: `The pattern is: SELECT * FROM table_name; — replace table_name with "quests".`,
          explanation: `SELECT * FROM quests; asks the database: "Give me every column of every row in the quests table." The * is a wildcard meaning "everything." This is the most basic way to read data.`,
        },
        {
          instruction: `Nice work! But sometimes you don't need ALL the columns — just specific ones. Instead of *, you list the column names separated by commas. Now add a second query below that selects ONLY the title and xp columns from quests.`,
          starterCode: `-- Query 1: All columns\nSELECT * FROM quests;\n\n-- Write a query to get ONLY the title and xp columns from quests\n`,
          expectedCode: `SELECT * FROM quests;\nSELECT title, xp FROM quests;`,
          validationKeywords: ["SELECT", "title", "xp", "FROM", "quests"],
          hint: `Replace * with the column names you want, separated by a comma: SELECT title, xp FROM quests;`,
          explanation: `SELECT title, xp FROM quests; only returns those two columns. This is better for performance — why download data you don't need? In real apps, tables can have dozens of columns, so picking only what you need is a good habit.`,
        },
        {
          instruction: `Now let's filter! The WHERE clause lets you set a condition — only rows that match get returned. Think of it as a bouncer checking each row: "Is your xp greater than 100? No? You can't come in." Add a third query that selects all columns from quests WHERE xp is greater than 100.`,
          starterCode: `-- Query 1: All columns\nSELECT * FROM quests;\n\n-- Query 2: Specific columns\nSELECT title, xp FROM quests;\n\n-- Write a query to get all quests where xp is greater than 100\n`,
          expectedCode: `SELECT * FROM quests;\nSELECT title, xp FROM quests;\nSELECT * FROM quests WHERE xp > 100;`,
          validationKeywords: ["SELECT", "FROM", "quests", "WHERE", "xp", ">", "100"],
          hint: `Add WHERE after the table name: SELECT * FROM quests WHERE xp > 100;`,
          explanation: `SELECT * FROM quests WHERE xp > 100; filters the results so you only get rows where the xp column has a value greater than 100. WHERE is incredibly powerful — you can use =, >, <, >=, <=, and != to compare values. Almost every real query uses WHERE to narrow down results.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain SELECT syntax and how WHERE filtering works",
          "Show examples of selecting specific columns vs all columns",
          "Describe what a SQL query does step by step",
        ],
        studentMustDo: [
          "Write each SELECT query from memory after studying the syntax",
          "Modify the WHERE clause to use a different condition (e.g., xp < 50, title = 'specific')",
          "Write a query that combines column selection AND a WHERE clause in one statement",
        ],
        mustExplain: [
          "What does SELECT * mean and when would you avoid using it?",
          "How does the WHERE clause filter rows — does it happen before or after selection?",
          "What is the difference between = and > in a WHERE condition?",
        ],
      },
    },
    {
      id: 2,
      title: "CRUD Forge",
      briefing: `What is CRUD? The Four Operations Every App Needs\n\nCRUD stands for Create, Read, Update, Delete — the four fundamental operations for working with data. Every app you use does these: creating a new post (Create), viewing your feed (Read), editing your profile (Update), removing a comment (Delete).\n\nIn SQL, each CRUD operation has its own command:\n\n  -- CREATE: Add a new row\n  INSERT INTO quests (title, xp) VALUES ('Dragon Hunt', 200);\n\n  -- READ: (You already learned this — SELECT!)\n\n  -- UPDATE: Change existing data\n  UPDATE quests SET xp = 300 WHERE id = 1;\n\n  -- DELETE: Remove a row\n  DELETE FROM quests WHERE id = 1;\n\nCRITICAL SAFETY RULE: Always use WHERE with UPDATE and DELETE! Without it, you affect EVERY row in the table. Running DELETE FROM quests with no WHERE clause deletes ALL your quests. This is one of the most common and dangerous mistakes in SQL.\n\nReal-world use: A to-do app is pure CRUD — add tasks (INSERT), view them (SELECT), mark complete (UPDATE), remove them (DELETE). Master these four operations and you can build the data layer for any app.`,
      description:
        "Write INSERT, UPDATE, and DELETE statements. Insert a new quest with title, description, and xp. Update a quest's xp by its id. Delete a quest by its id.",
      hint: "INSERT INTO table (col1, col2) VALUES ('val1', 'val2'). UPDATE table SET col = value WHERE id = 1. DELETE FROM table WHERE id = 1.",
      starterCode: `-- 1. Insert a new quest into the quests table
--    Columns: title, description, xp
--    Values: 'Dragon Slayer', 'Defeat the final dragon', 500


-- 2. Update the xp to 750 for the quest with id = 1


-- 3. Delete the quest with id = 3
`,
      solution: `-- 1. Insert a new quest
INSERT INTO quests (title, description, xp)
VALUES ('Dragon Slayer', 'Defeat the final dragon', 500);

-- 2. Update xp for quest id 1
UPDATE quests SET xp = 750 WHERE id = 1;

-- 3. Delete quest with id 3
DELETE FROM quests WHERE id = 3;`,
      validationKeywords: ["INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM", "WHERE"],
      xp: 100,
      tutorial: [
        {
          instruction: `Time to CREATE data! The INSERT INTO command adds a new row to a table. You specify which table and columns, then provide the values. The pattern is: INSERT INTO table (column1, column2) VALUES ('value1', 'value2'); — Write an INSERT statement to add a new quest with title 'Dragon Slayer', description 'Defeat the final dragon', and xp of 500.`,
          starterCode: `-- Write an INSERT statement to add a new quest\n-- Columns: title, description, xp\n-- Values: 'Dragon Slayer', 'Defeat the final dragon', 500\n`,
          expectedCode: `INSERT INTO quests (title, description, xp)\nVALUES ('Dragon Slayer', 'Defeat the final dragon', 500);`,
          validationKeywords: ["INSERT INTO", "quests", "title", "description", "xp", "VALUES", "Dragon Slayer"],
          hint: `The pattern is: INSERT INTO quests (title, description, xp) VALUES ('Dragon Slayer', 'Defeat the final dragon', 500);`,
          explanation: `INSERT INTO creates a brand new row. You list the columns you're filling in parentheses, then VALUES with the matching data. Text values go in quotes, numbers don't. The database assigns an ID automatically.`,
        },
        {
          instruction: `Now let's UPDATE existing data. UPDATE changes values in rows that already exist. The SET keyword says which column to change, and WHERE targets which specific row. THIS IS CRITICAL: without WHERE, you'd update EVERY row in the table! Add an UPDATE statement below that sets xp to 750 for the quest with id = 1.`,
          starterCode: `-- Insert a new quest\nINSERT INTO quests (title, description, xp)\nVALUES ('Dragon Slayer', 'Defeat the final dragon', 500);\n\n-- Write an UPDATE statement to change xp to 750 where id = 1\n-- REMEMBER: Always use WHERE with UPDATE!\n`,
          expectedCode: `INSERT INTO quests (title, description, xp)\nVALUES ('Dragon Slayer', 'Defeat the final dragon', 500);\n\nUPDATE quests SET xp = 750 WHERE id = 1;`,
          validationKeywords: ["UPDATE", "quests", "SET", "xp", "750", "WHERE", "id"],
          hint: `The pattern is: UPDATE quests SET xp = 750 WHERE id = 1; — SET says what to change, WHERE says which row.`,
          explanation: `UPDATE quests SET xp = 750 WHERE id = 1; finds the row with id 1 and changes its xp to 750. Without WHERE, it would change xp for EVERY quest in the table — one of the most dangerous mistakes in SQL. Always double-check your WHERE clause before running an UPDATE.`,
        },
        {
          instruction: `Last CRUD operation: DELETE! This removes rows from a table. Just like UPDATE, you MUST use WHERE to specify which row to delete. Without WHERE, you'd delete everything — game over. Add a DELETE statement that removes the quest with id = 3.`,
          starterCode: `-- Insert a new quest\nINSERT INTO quests (title, description, xp)\nVALUES ('Dragon Slayer', 'Defeat the final dragon', 500);\n\n-- Update xp for quest id 1\nUPDATE quests SET xp = 750 WHERE id = 1;\n\n-- Write a DELETE statement to remove the quest with id = 3\n-- REMEMBER: Always use WHERE with DELETE!\n`,
          expectedCode: `INSERT INTO quests (title, description, xp)\nVALUES ('Dragon Slayer', 'Defeat the final dragon', 500);\n\nUPDATE quests SET xp = 750 WHERE id = 1;\n\nDELETE FROM quests WHERE id = 3;`,
          validationKeywords: ["DELETE FROM", "quests", "WHERE", "id", "3"],
          hint: `The pattern is: DELETE FROM quests WHERE id = 3; — no SET needed, you're removing the whole row.`,
          explanation: `DELETE FROM quests WHERE id = 3; removes that specific row permanently. Notice you don't need SET because you're not changing a value — you're removing the entire row. You've now learned all four CRUD operations: INSERT (Create), SELECT (Read), UPDATE (Update), DELETE (Delete). These are the building blocks of every data-driven app.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain INSERT, UPDATE, and DELETE syntax",
          "Show how WHERE prevents accidental mass updates or deletes",
          "Describe the importance of the WHERE clause in UPDATE and DELETE",
        ],
        studentMustDo: [
          "Write all three SQL statements from scratch",
          "Change the INSERT values to your own quest data",
          "Write an UPDATE without a WHERE clause (mentally) and explain what would happen",
        ],
        mustExplain: [
          "What happens if you run DELETE FROM quests without a WHERE clause?",
          "What is the difference between INSERT and UPDATE?",
          "Why is the WHERE clause critical for UPDATE and DELETE operations?",
        ],
      },
    },
    {
      id: 3,
      title: "Filter & Sort Matrix",
      briefing: `Sorting, Limiting, and Pattern Matching in SQL\n\nSo far you can SELECT and filter with WHERE. But real apps need more control — sorting results, limiting how many come back, and searching by patterns. These three tools make your queries production-ready.\n\nORDER BY sorts your results by a column:\n\n  SELECT * FROM quests ORDER BY xp DESC;  -- Highest xp first\n  SELECT * FROM quests ORDER BY title ASC; -- Alphabetical (A-Z)\n\nLIMIT restricts how many rows you get back:\n\n  SELECT * FROM quests ORDER BY xp DESC LIMIT 3; -- Top 3 only\n\nLIKE lets you search for patterns using % as a wildcard:\n\n  SELECT * FROM quests WHERE title LIKE '%dragon%'; -- Contains "dragon" anywhere\n  SELECT * FROM quests WHERE title LIKE 'The%';      -- Starts with "The"\n\nYou can combine multiple conditions with AND and OR:\n\n  SELECT * FROM quests WHERE xp > 100 AND status = 'active';\n  SELECT * FROM quests WHERE title LIKE '%dragon%' OR xp > 500;\n\nReal-world use: These are essential for building search features (LIKE), pagination (LIMIT), leaderboards (ORDER BY DESC LIMIT 10), and filtered views (AND/OR). Almost every list you see in an app uses some combination of these.`,
      description:
        "Write queries with advanced filtering. Use ORDER BY to sort quests by xp descending. Use LIMIT to get only the top 3. Use LIKE to find quests with 'dragon' in the title. Combine WHERE conditions with AND.",
      hint: "ORDER BY col DESC sorts descending. LIMIT 3 restricts rows. LIKE '%text%' does pattern matching. Combine with AND: WHERE xp > 50 AND status = 'active'.",
      starterCode: `-- 1. Select all quests ordered by xp, highest first


-- 2. Select only the top 3 highest-xp quests


-- 3. Find quests with 'dragon' anywhere in the title (case-insensitive)


-- 4. Select quests where xp > 100 AND status is 'active'
`,
      solution: `-- 1. All quests ordered by xp descending
SELECT * FROM quests ORDER BY xp DESC;

-- 2. Top 3 highest-xp quests
SELECT * FROM quests ORDER BY xp DESC LIMIT 3;

-- 3. Quests with 'dragon' in title
SELECT * FROM quests WHERE LOWER(title) LIKE '%dragon%';

-- 4. Quests where xp > 100 and status is active
SELECT * FROM quests WHERE xp > 100 AND status = 'active';`,
      validationKeywords: ["ORDER BY", "DESC", "LIMIT", "LIKE", "AND", "WHERE"],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's sort your query results! ORDER BY arranges rows by a column. Add DESC for descending (highest first) or ASC for ascending (lowest first — this is the default). Write a query that selects all quests sorted by xp from highest to lowest.`,
          starterCode: `-- Write a query to select all quests, sorted by xp from highest to lowest\n`,
          expectedCode: `SELECT * FROM quests ORDER BY xp DESC;`,
          validationKeywords: ["SELECT", "FROM", "quests", "ORDER BY", "xp", "DESC"],
          hint: `The pattern is: SELECT * FROM quests ORDER BY xp DESC; — DESC means descending (biggest first).`,
          explanation: `SELECT * FROM quests ORDER BY xp DESC; returns all quests sorted so the highest-xp quests appear first. This is how leaderboards work — sort by score descending to show the top players. Without DESC, it defaults to ASC (ascending, lowest first).`,
        },
        {
          instruction: `Great! But what if you only want the top few results? LIMIT restricts how many rows come back. Add LIMIT 3 to your query so you only get the top 3 highest-xp quests.`,
          starterCode: `-- All quests sorted by xp descending\nSELECT * FROM quests ORDER BY xp DESC;\n\n-- Now modify the query above to only return the TOP 3 results\n-- Write the full query with ORDER BY and LIMIT\n`,
          expectedCode: `SELECT * FROM quests ORDER BY xp DESC;\nSELECT * FROM quests ORDER BY xp DESC LIMIT 3;`,
          validationKeywords: ["ORDER BY", "DESC", "LIMIT", "3"],
          hint: `Just add LIMIT 3 at the end: SELECT * FROM quests ORDER BY xp DESC LIMIT 3;`,
          explanation: `LIMIT 3 says "only give me 3 rows." Combined with ORDER BY xp DESC, you get the top 3 highest-xp quests. This is essential for pagination (showing 10 results per page) and for "top N" features like "Top 10 Players."`,
        },
        {
          instruction: `Now let's search! LIKE lets you match patterns in text. The % symbol is a wildcard meaning "anything can go here." So '%dragon%' matches any title that contains "dragon" anywhere. Write a query to find quests where the title contains 'dragon'.`,
          starterCode: `-- Sorted quests\nSELECT * FROM quests ORDER BY xp DESC;\n\n-- Top 3\nSELECT * FROM quests ORDER BY xp DESC LIMIT 3;\n\n-- Write a query to find quests with 'dragon' anywhere in the title\n`,
          expectedCode: `SELECT * FROM quests ORDER BY xp DESC;\nSELECT * FROM quests ORDER BY xp DESC LIMIT 3;\nSELECT * FROM quests WHERE title LIKE '%dragon%';`,
          validationKeywords: ["SELECT", "WHERE", "title", "LIKE", "%dragon%"],
          hint: `Use WHERE with LIKE: SELECT * FROM quests WHERE title LIKE '%dragon%'; — the % on both sides means "dragon" can appear anywhere.`,
          explanation: `LIKE '%dragon%' matches any title containing "dragon" — whether it's "Dragon Hunt", "Baby dragon quest", or "The dragon's lair." The % wildcards on both sides mean "any characters before and after." You can also use 'Dragon%' (starts with) or '%dragon' (ends with).`,
        },
        {
          instruction: `Finally, let's combine conditions! AND lets you require multiple things to be true. It's like saying "I want quests that are BOTH high-xp AND active." Write a query that selects quests where xp > 100 AND status = 'active'.`,
          starterCode: `-- Sorted quests\nSELECT * FROM quests ORDER BY xp DESC;\n\n-- Top 3\nSELECT * FROM quests ORDER BY xp DESC LIMIT 3;\n\n-- Pattern search\nSELECT * FROM quests WHERE title LIKE '%dragon%';\n\n-- Write a query with TWO conditions using AND\n-- Find quests where xp > 100 AND status is 'active'\n`,
          expectedCode: `SELECT * FROM quests ORDER BY xp DESC;\nSELECT * FROM quests ORDER BY xp DESC LIMIT 3;\nSELECT * FROM quests WHERE title LIKE '%dragon%';\nSELECT * FROM quests WHERE xp > 100 AND status = 'active';`,
          validationKeywords: ["WHERE", "xp", ">", "100", "AND", "status", "active"],
          hint: `Use AND between conditions: SELECT * FROM quests WHERE xp > 100 AND status = 'active';`,
          explanation: `AND combines two conditions — BOTH must be true for a row to be included. You can chain as many as you need: WHERE xp > 100 AND status = 'active' AND user_id = 5. There's also OR which includes rows where EITHER condition is true. These are the building blocks of every search and filter feature you've ever used.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain ORDER BY, LIMIT, and LIKE syntax",
          "Show how to combine multiple WHERE conditions with AND/OR",
          "Describe case-insensitive searching with LOWER()",
        ],
        studentMustDo: [
          "Write a query that uses ORDER BY ASC instead of DESC and observe the difference",
          "Create a LIKE query searching for a different keyword",
          "Combine three conditions in a single WHERE clause using AND and OR",
        ],
        mustExplain: [
          "What is the difference between ORDER BY ASC and DESC?",
          "How does the LIKE pattern '%text%' work and what do the % symbols mean?",
          "What does LIMIT do and why is it important for large tables?",
        ],
      },
    },
    {
      id: 4,
      title: "Supabase Conduit",
      briefing: `What is Supabase? SQL Meets JavaScript\n\nSupabase is an open-source backend service that gives you a full PostgreSQL database plus a JavaScript API to talk to it. Instead of writing raw SQL, you call JavaScript methods that map directly to SQL operations.\n\nFirst, you create a client — this is your connection to the database:\n\n  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);\n\nThen every SQL concept you learned translates to a JS method chain:\n\n  -- SQL:  SELECT * FROM quests;\n  -- JS:   supabase.from('quests').select('*')\n\n  -- SQL:  INSERT INTO quests (title, xp) VALUES ('Hunt', 200);\n  -- JS:   supabase.from('quests').insert({ title: 'Hunt', xp: 200 })\n\n  -- SQL:  UPDATE quests SET xp = 300 WHERE id = 1;\n  -- JS:   supabase.from('quests').update({ xp: 300 }).eq('id', 1)\n\nEvery Supabase call returns { data, error }. You destructure this to get your results:\n\n  const { data, error } = await supabase.from('quests').select('*');\n  if (error) console.error(error.message);\n  // data is an array of quest objects\n\nThe await keyword is needed because database calls are asynchronous — the data has to travel over the network.\n\nReal-world use: Supabase powers the backends of real apps. Instead of building your own API server, you get a ready-made database with a clean JS interface. It is one of the fastest ways to go from idea to working app.`,
      description:
        "Use the Supabase JavaScript client to perform queries. Initialize the client, then select all rows from a 'quests' table, insert a new row, and update a row — all using the Supabase JS API.",
      hint: "Use supabase.from('table').select('*') to read. Use .insert({ col: value }) to add. Use .update({ col: value }).eq('id', 1) to update a specific row.",
      starterCode: `import { createClient } from "@supabase/supabase-js";

// 1. Initialize the Supabase client
//    Use environment variables: SUPABASE_URL and SUPABASE_ANON_KEY


// 2. Create an async function getAllQuests()
//    Use supabase to select all rows from 'quests'


// 3. Create an async function addQuest(title, description, xp)
//    Use supabase to insert a new row into 'quests'


// 4. Create an async function updateQuestXp(id, newXp)
//    Use supabase to update the xp of a quest by its id
`,
      solution: `import { createClient } from "@supabase/supabase-js";

// 1. Initialize client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// 2. Get all quests
async function getAllQuests() {
  const { data, error } = await supabase.from("quests").select("*");
  if (error) console.error("Error:", error.message);
  return data;
}

// 3. Add a quest
async function addQuest(title, description, xp) {
  const { data, error } = await supabase
    .from("quests")
    .insert({ title, description, xp })
    .select();
  if (error) console.error("Error:", error.message);
  return data;
}

// 4. Update quest XP
async function updateQuestXp(id, newXp) {
  const { data, error } = await supabase
    .from("quests")
    .update({ xp: newXp })
    .eq("id", id)
    .select();
  if (error) console.error("Error:", error.message);
  return data;
}`,
      validationKeywords: [
        "createClient",
        "supabase",
        "from",
        ".select(",
        ".insert(",
        ".update(",
        ".eq(",
        "async",
        "await",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Time to connect JavaScript to a database! Supabase gives you a JS client that talks to your database. First, you need to create a client using createClient() with your project URL and API key. These are like your database's address and password. Write the code to initialize the Supabase client.`,
          starterCode: `import { createClient } from "@supabase/supabase-js";\n\n// Initialize the Supabase client\n// Use process.env.SUPABASE_URL and process.env.SUPABASE_ANON_KEY\n`,
          expectedCode: `import { createClient } from "@supabase/supabase-js";\n\nconst supabase = createClient(\n  process.env.SUPABASE_URL,\n  process.env.SUPABASE_ANON_KEY\n);`,
          validationKeywords: ["createClient", "supabase", "SUPABASE_URL", "SUPABASE_ANON_KEY"],
          hint: `The pattern is: const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);`,
          explanation: `createClient() creates your connection to the Supabase database. The URL tells it where your database lives, and the anon key authenticates your requests. We store these in environment variables (process.env) so they're not hardcoded in your source code — that would be a security risk.`,
        },
        {
          instruction: `Now let's read data! In SQL you wrote SELECT * FROM quests. In Supabase JS, you chain methods: supabase.from("quests").select("*"). Since database calls travel over the network, you need async/await. Write an async function getAllQuests() that selects all rows from the quests table.`,
          starterCode: `import { createClient } from "@supabase/supabase-js";\n\nconst supabase = createClient(\n  process.env.SUPABASE_URL,\n  process.env.SUPABASE_ANON_KEY\n);\n\n// Write an async function getAllQuests()\n// Use supabase.from("quests").select("*")\n// Destructure { data, error } from the result\n// Return data\n`,
          expectedCode: `import { createClient } from "@supabase/supabase-js";\n\nconst supabase = createClient(\n  process.env.SUPABASE_URL,\n  process.env.SUPABASE_ANON_KEY\n);\n\nasync function getAllQuests() {\n  const { data, error } = await supabase.from("quests").select("*");\n  if (error) console.error("Error:", error.message);\n  return data;\n}`,
          validationKeywords: ["async", "getAllQuests", "await", "supabase", "from", "quests", "select", "data", "error"],
          hint: `The pattern is: async function getAllQuests() { const { data, error } = await supabase.from("quests").select("*"); return data; }`,
          explanation: `supabase.from("quests").select("*") is the JS equivalent of SELECT * FROM quests. The await keyword pauses until the database responds. Every Supabase call returns { data, error } — data has your results (an array of objects), and error tells you if something went wrong. Always check for errors!`,
        },
        {
          instruction: `Let's complete the CRUD! Add two more functions: addQuest() that inserts a new row, and updateQuestXp() that updates an existing row. For insert, use .insert({ object }). For update, use .update({ object }).eq("column", value) — the .eq() is like WHERE in SQL.`,
          starterCode: `import { createClient } from "@supabase/supabase-js";\n\nconst supabase = createClient(\n  process.env.SUPABASE_URL,\n  process.env.SUPABASE_ANON_KEY\n);\n\nasync function getAllQuests() {\n  const { data, error } = await supabase.from("quests").select("*");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\n// Write async function addQuest(title, description, xp)\n// Use .insert({ title, description, xp }).select()\n\n\n// Write async function updateQuestXp(id, newXp)\n// Use .update({ xp: newXp }).eq("id", id).select()\n`,
          expectedCode: `import { createClient } from "@supabase/supabase-js";\n\nconst supabase = createClient(\n  process.env.SUPABASE_URL,\n  process.env.SUPABASE_ANON_KEY\n);\n\nasync function getAllQuests() {\n  const { data, error } = await supabase.from("quests").select("*");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function addQuest(title, description, xp) {\n  const { data, error } = await supabase.from("quests").insert({ title, description, xp }).select();\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function updateQuestXp(id, newXp) {\n  const { data, error } = await supabase.from("quests").update({ xp: newXp }).eq("id", id).select();\n  if (error) console.error("Error:", error.message);\n  return data;\n}`,
          validationKeywords: ["addQuest", "updateQuestXp", ".insert(", ".update(", ".eq(", "async", "await"],
          hint: `For insert: const { data, error } = await supabase.from("quests").insert({ title, description, xp }).select(); For update: .update({ xp: newXp }).eq("id", id).select();`,
          explanation: `.insert() creates a new row — you pass an object where keys are column names and values are the data. .update() modifies existing rows, but you MUST chain .eq() to specify which row — just like WHERE in SQL. Without .eq(), you'd update every row! The .select() at the end returns the affected rows so you can see what changed.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the Supabase JavaScript client API and method chaining",
          "Show how .from().select() maps to SQL SELECT",
          "Describe the difference between .insert() and .update()",
        ],
        studentMustDo: [
          "Write all three async functions from scratch using the Supabase docs as reference",
          "Add error handling that logs specific error messages for each operation",
          "Modify the addQuest function to also return the inserted data using .select()",
        ],
        mustExplain: [
          "How does supabase.from('table').select('*') translate to SQL?",
          "What does the { data, error } destructuring pattern give you?",
          "Why does .eq('id', 1) come after .update() — what does it do?",
        ],
      },
    },
    {
      id: 5,
      title: "Relationship Binding",
      briefing: `Table Relationships and Foreign Keys\n\nReal apps don't store everything in one giant table. Imagine an online store: if you put the customer's full name and address on every single order row, you'd have massive duplication. Instead, you split data into related tables and link them.\n\nA foreign key is a column in one table that references the ID of another table:\n\n  users table:   id | name | email\n  quests table:  id | title | xp | user_id  <-- foreign key pointing to users.id\n  rewards table: id | item_name | quest_id  <-- foreign key pointing to quests.id\n\nThis is called normalization — each piece of data lives in one place, and tables reference each other by ID.\n\nSupabase makes querying related data simple with nested selects:\n\n  // Get all quests WITH their related rewards in one call\n  const { data } = await supabase\n    .from('quests')\n    .select('*, rewards(*)');\n\n  // Each quest object now has a rewards array nested inside it:\n  // { id: 1, title: 'Dragon Hunt', xp: 200, rewards: [{ item_name: 'Sword', ... }] }\n\nThe 'rewards(*)' inside select() tells Supabase: "also fetch all columns from the related rewards table." Supabase figures out the join automatically using the foreign key.\n\nReal-world use: Social media posts with comments, e-commerce orders with items, users with profiles — every complex app relies on table relationships. Understanding them is essential for building anything beyond a single-table app.`,
      description:
        "Work with related tables. Query quests and their associated rewards using Supabase's relational syntax. Fetch a user's quests by user_id. Join data from two tables in a single query.",
      hint: "Supabase supports nested selects for relationships: supabase.from('quests').select('*, rewards(*)') fetches quests with their related rewards. Filter with .eq('user_id', userId).",
      starterCode: `// Assume tables:
// quests: id, title, xp, user_id
// rewards: id, quest_id, item_name, rarity

// 1. Create async function getQuestsWithRewards()
//    Fetch all quests AND their related rewards in one query


// 2. Create async function getUserQuests(userId)
//    Fetch quests that belong to a specific user


// 3. Create async function getQuestDetails(questId)
//    Fetch a single quest with its rewards, filtered by questId
`,
      solution: `// 1. Quests with related rewards
async function getQuestsWithRewards() {
  const { data, error } = await supabase
    .from("quests")
    .select("*, rewards(*)");
  if (error) console.error("Error:", error.message);
  return data;
}

// 2. User's quests
async function getUserQuests(userId) {
  const { data, error } = await supabase
    .from("quests")
    .select("*")
    .eq("user_id", userId);
  if (error) console.error("Error:", error.message);
  return data;
}

// 3. Single quest with rewards
async function getQuestDetails(questId) {
  const { data, error } = await supabase
    .from("quests")
    .select("*, rewards(*)")
    .eq("id", questId)
    .single();
  if (error) console.error("Error:", error.message);
  return data;
}`,
      validationKeywords: [
        "getQuestsWithRewards",
        "getUserQuests",
        "getQuestDetails",
        "from",
        ".select(",
        "rewards(*)",
        ".eq(",
        ".single()",
        "async",
        "await",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Real apps have related tables — quests have rewards, users have quests. Supabase lets you fetch related data in one call using nested selects. Inside .select(), you add the related table name with (*) to grab all its columns too. Write a function getQuestsWithRewards() that fetches all quests AND their related rewards in one query.`,
          starterCode: `// Tables:\n// quests: id, title, xp, user_id\n// rewards: id, quest_id, item_name, rarity\n\n// Write async function getQuestsWithRewards()\n// Use supabase.from("quests").select("*, rewards(*)")\n`,
          expectedCode: `async function getQuestsWithRewards() {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)");\n  if (error) console.error("Error:", error.message);\n  return data;\n}`,
          validationKeywords: ["async", "getQuestsWithRewards", "from", "quests", "select", "rewards(*)"],
          hint: `The magic is in the select string: .select("*, rewards(*)") — this tells Supabase to include all quest columns PLUS all related reward columns.`,
          explanation: `"*, rewards(*)" tells Supabase: "Give me all columns from quests, AND for each quest, also fetch all columns from the related rewards table." Supabase automatically knows how to join them because the rewards table has a quest_id foreign key pointing to quests.id. Each quest object will now have a rewards array nested inside it.`,
        },
        {
          instruction: `Now let's filter by a relationship! If you want to get all quests that belong to a specific user, you use .eq() to filter by user_id — just like WHERE user_id = ? in SQL. Add a function getUserQuests(userId) below your first function.`,
          starterCode: `// Tables:\n// quests: id, title, xp, user_id\n// rewards: id, quest_id, item_name, rarity\n\nasync function getQuestsWithRewards() {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\n// Write async function getUserQuests(userId)\n// Select all columns from quests, filtered by user_id\n`,
          expectedCode: `async function getQuestsWithRewards() {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function getUserQuests(userId) {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*")\n    .eq("user_id", userId);\n  if (error) console.error("Error:", error.message);\n  return data;\n}`,
          validationKeywords: ["async", "getUserQuests", "userId", ".eq(", "user_id"],
          hint: `Chain .eq("user_id", userId) after .select("*") to filter: supabase.from("quests").select("*").eq("user_id", userId)`,
          explanation: `.eq("user_id", userId) is the Supabase equivalent of WHERE user_id = ? in SQL. It filters the results to only return quests that belong to that user. You can chain multiple .eq() calls or use other filters like .gt() (greater than), .lt() (less than), and .like() for pattern matching.`,
        },
        {
          instruction: `Finally, sometimes you want just ONE record, not an array. Supabase's .single() method returns a single object instead of an array — and throws an error if zero or multiple rows match. Write a function getQuestDetails(questId) that fetches one quest with its rewards, filtered by quest ID.`,
          starterCode: `// Tables:\n// quests: id, title, xp, user_id\n// rewards: id, quest_id, item_name, rarity\n\nasync function getQuestsWithRewards() {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function getUserQuests(userId) {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*")\n    .eq("user_id", userId);\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\n// Write async function getQuestDetails(questId)\n// Select quest with rewards, filter by id, use .single()\n`,
          expectedCode: `async function getQuestsWithRewards() {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)");\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function getUserQuests(userId) {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*")\n    .eq("user_id", userId);\n  if (error) console.error("Error:", error.message);\n  return data;\n}\n\nasync function getQuestDetails(questId) {\n  const { data, error } = await supabase\n    .from("quests")\n    .select("*, rewards(*)")\n    .eq("id", questId)\n    .single();\n  if (error) console.error("Error:", error.message);\n  return data;\n}`,
          validationKeywords: ["async", "getQuestDetails", "questId", ".eq(", ".single()", "rewards(*)"],
          hint: `Chain .eq("id", questId).single() after .select("*, rewards(*)") — .single() returns one object instead of an array.`,
          explanation: `.single() tells Supabase "I expect exactly one result — give me an object, not an array." This is perfect for detail pages where you're fetching one specific item by its ID. If no rows match (or multiple do), Supabase returns an error — which helps you catch bugs. You've now mastered relational queries: fetching related data, filtering by relationships, and getting single records.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain how Supabase handles table relationships with nested selects",
          "Show the 'table(*)' syntax for joining related data",
          "Describe what .single() does vs returning an array",
        ],
        studentMustDo: [
          "Write the relational query syntax from memory after reading the Supabase docs",
          "Modify getQuestDetails to only return specific columns from both tables",
          "Add error handling to each function and test what happens with an invalid quest ID",
        ],
        mustExplain: [
          "What does 'rewards(*)' inside a .select() call do?",
          "How does Supabase know which table to join — what links quests to rewards?",
          "What is the difference between .single() and getting the first element of an array?",
        ],
      },
    },
  ],
  bossChallenge: {
    title: "The Notes Keeper",
    briefing: `Building a Full CRUD App: The End-to-End Pattern\n\nYou have learned each CRUD operation individually. Now it is time to wire them all together into a real, working application. Every data-driven web app follows the same pattern:\n\n  1. Define your data model (what table, what columns)\n  2. Write a function for each CRUD operation\n  3. Render the data to the UI\n  4. Wire up event handlers (buttons, forms) to trigger those functions\n\nHere is how each user action maps to a database operation:\n\n  User clicks "Save"    -> createNote()  -> INSERT INTO notes\n  Page loads            -> fetchNotes()   -> SELECT * FROM notes\n  User clicks "Edit"    -> updateNote()   -> UPDATE notes SET ... WHERE id = ?\n  User clicks "Delete"  -> deleteNote()   -> DELETE FROM notes WHERE id = ?\n\nThe refresh pattern is key: after every create, update, or delete, you call fetchNotes() again to re-render the latest data. This keeps your UI in sync with the database.\n\nFor rendering, you loop through the data array and build HTML for each item, attaching event listeners to the edit and delete buttons so they call the right function with the right ID.\n\nReal-world use: This exact pattern — CRUD functions + render loop + event handlers — is the skeleton of every notes app, to-do list, blog, inventory system, and admin dashboard. Once you can build this, you can build any data-driven app.`,
    description:
      "Build a full CRUD notes app using Supabase! Create functions to fetch all notes, add a note, update a note, and delete a note. Include error handling and render the notes to the DOM with edit and delete buttons.",
    starterCode: `// === THE NOTES KEEPER ===
// Full CRUD Notes App with Supabase

// HTML available:
// <input id="noteTitle" placeholder="Title..." />
// <textarea id="noteBody" placeholder="Write your note..."></textarea>
// <button id="saveBtn">Save Note</button>
// <div id="notesList"></div>

// Table: notes (id, title, body, created_at)

// 1. Create async function fetchNotes()
//    - Select all notes ordered by created_at descending
//    - Call renderNotes with the data

// 2. Create async function createNote(title, body)
//    - Insert a new note
//    - Call fetchNotes() to refresh the list

// 3. Create async function updateNote(id, title, body)
//    - Update the note matching the id
//    - Call fetchNotes() to refresh the list

// 4. Create async function deleteNote(id)
//    - Delete the note matching the id
//    - Call fetchNotes() to refresh the list

// 5. Create function renderNotes(notes)
//    - Clear #notesList
//    - For each note, create a div with title, body, edit btn, delete btn

// 6. Wire up the saveBtn event listener
`,
    solution: `async function fetchNotes() {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Fetch error:", error.message);
    return;
  }
  renderNotes(data);
}

async function createNote(title, body) {
  const { error } = await supabase
    .from("notes")
    .insert({ title, body });

  if (error) {
    console.error("Create error:", error.message);
    return;
  }
  await fetchNotes();
}

async function updateNote(id, title, body) {
  const { error } = await supabase
    .from("notes")
    .update({ title, body })
    .eq("id", id);

  if (error) {
    console.error("Update error:", error.message);
    return;
  }
  await fetchNotes();
}

async function deleteNote(id) {
  const { error } = await supabase
    .from("notes")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Delete error:", error.message);
    return;
  }
  await fetchNotes();
}

function renderNotes(notes) {
  const container = document.querySelector("#notesList");
  container.innerHTML = "";

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note-card";

    const h3 = document.createElement("h3");
    h3.textContent = note.title;
    const p = document.createElement("p");
    p.textContent = note.body;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteNote(note.id));

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => editNote(note.id));

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(deleteBtn);
    div.appendChild(editBtn);
    container.appendChild(div);
  });
}

const saveBtn = document.querySelector("#saveBtn");
saveBtn.addEventListener("click", async () => {
  const title = document.querySelector("#noteTitle").value.trim();
  const body = document.querySelector("#noteBody").value.trim();

  if (title && body) {
    await createNote(title, body);
    document.querySelector("#noteTitle").value = "";
    document.querySelector("#noteBody").value = "";
  }
});

// Load notes on start
fetchNotes();`,
    validationKeywords: [
      "fetchNotes",
      "createNote",
      "updateNote",
      "deleteNote",
      "renderNotes",
      "from",
      ".select(",
      ".insert(",
      ".update(",
      ".delete(",
      ".eq(",
      "querySelector",
      "addEventListener",
      "async",
      "await",
      "order",
    ],
    xp: 500,
    portfolioProject: {
      title: "Profile Archive",
      description:
        "Build a standalone Profile Archive — a web app that uses Supabase to store, display, edit, and delete user profiles. Think of it as a simple contact directory or character database. This project proves you can perform full CRUD operations with a real database, handle data relationships, and build a persistent data-driven application.",
      requirements: [
        "A Supabase project with at least one table (e.g., profiles with name, bio, avatar_url, created_at)",
        "Full CRUD: create new profiles, read/display all profiles, update existing profiles, delete profiles",
        "A form to add and edit profiles with input validation",
        "Profiles displayed in a list or grid layout with all stored data visible",
        "Sorting or filtering capability (e.g., sort by name, filter by keyword)",
        "Error handling for all database operations with user-friendly messages",
        "Row Level Security (RLS) enabled on all tables",
        "Deployed to Vercel (or similar) with a working public URL",
      ],
      deploymentInstructions:
        "Create a new project with a Supabase backend. Build the UI with any framework or vanilla JS. Set up environment variables for your Supabase URL and anon key. Enable RLS on your tables. Deploy to Vercel and submit the live URL below.",
      xp: 1000,
    },
  },
};

// ============================================================
// Level 4 — The Auth Shield
// ============================================================

const level4: Level = {
  id: 4,
  title: "The Auth Shield",
  description:
    "Forge the Auth Shield to protect your applications. Learn to verify identities, manage sessions, and guard routes from unauthorized access.",
  icon: "🛡️",
  learningGoal:
    "Implement signup, login, session management, protected routes, and user profiles using Supabase Auth.",
  realWorldExplanation:
    "Authentication is in every production app. Getting it wrong means security breaches and data leaks. Companies need devs who understand auth flows, session tokens, and access control — it's a must-have skill.",
  xpPerMission: 100,
  bossXp: 500,
  requiredXp: 1500,
  referenceLinks: [
    { label: "Supabase Docs: Auth Overview", url: "https://supabase.com/docs/guides/auth" },
    { label: "Supabase Docs: Sign Up", url: "https://supabase.com/docs/reference/javascript/auth-signup" },
    { label: "Supabase Docs: Sign In", url: "https://supabase.com/docs/reference/javascript/auth-signinwithpassword" },
    { label: "Supabase Docs: Sessions", url: "https://supabase.com/docs/reference/javascript/auth-getsession" },
    { label: "OWASP: Auth Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html" },
  ],
  missions: [
    {
      id: 1,
      title: "Signup Ritual",
      briefing: `Authentication is the process of proving you are who you claim to be. It's the digital equivalent of showing your ID at the door.\n\nThe signup flow works like this:\n1. User provides an email and password\n2. The server hashes the password (scrambles it so even the database can't read it)\n3. The server stores the email + hashed password\n4. A confirmation email is sent to verify the address\n\nBefore sending anything to the server, we validate input on the client side:\n- Does the email contain an '@'?\n- Is the password long enough?\nThis catches obvious mistakes early and gives the user instant feedback — much better UX than waiting for a server round-trip just to hear "invalid email."\n\nSupabase Auth handles the hard parts for you:\n  const { data, error } = await supabase.auth.signUp({ email, password });\nOne line. It hashes the password, stores the user, generates tokens, and sends the confirmation email. You just need to build the form and handle the response.\n\nReal-world use: Every app with user accounts starts here. Twitter, Gmail, Netflix — they all have a signup flow that validates input, hashes passwords, and sends confirmation emails. Getting this right is the foundation of app security.`,
      description:
        "Build a signup form handler. Use Supabase Auth to register a new user with email and password. Display success or error messages to the user. Validate that the email format is correct and password is at least 6 characters.",
      hint: "Use supabase.auth.signUp({ email, password }). It returns { data, error }. Check error first, then confirm success. Use a simple regex or .includes('@') for email validation.",
      starterCode: `// HTML available:
// <input id="emailInput" type="email" placeholder="Email" />
// <input id="passwordInput" type="password" placeholder="Password" />
// <button id="signupBtn">Sign Up</button>
// <p id="message"></p>

// 1. Create a function validateInput(email, password)
//    - Check email contains '@'
//    - Check password is at least 6 characters
//    - Return { valid: boolean, error: string }

// 2. Create async function handleSignup()
//    - Get values from inputs
//    - Validate with validateInput
//    - Call supabase.auth.signUp
//    - Display success or error message

// 3. Wire up the signupBtn click listener
`,
      solution: `function validateInput(email, password) {
  if (!email.includes("@")) {
    return { valid: false, error: "Please enter a valid email" };
  }
  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters" };
  }
  return { valid: true, error: "" };
}

async function handleSignup() {
  const email = document.querySelector("#emailInput").value.trim();
  const password = document.querySelector("#passwordInput").value;
  const messageEl = document.querySelector("#message");

  const validation = validateInput(email, password);
  if (!validation.valid) {
    messageEl.textContent = validation.error;
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = "Signup successful! Check your email to confirm.";
  }
}

const signupBtn = document.querySelector("#signupBtn");
signupBtn.addEventListener("click", handleSignup);`,
      validationKeywords: [
        "validateInput",
        "handleSignup",
        "supabase.auth.signUp",
        "email",
        "password",
        "addEventListener",
        "querySelector",
        "error",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Let's build a signup form step by step. First, we need a function that checks whether the user typed a valid email and a strong enough password BEFORE we send anything to the server. This is called "input validation" — it catches obvious mistakes early so the user gets instant feedback.\n\nWrite a function called \`validateInput\` that takes \`email\` and \`password\` as parameters. Inside:\n- Check if \`email\` includes the '@' character. If not, return an object with \`valid: false\` and an \`error\` message.\n- Check if \`password.length\` is less than 6. If so, return \`valid: false\` with an appropriate error.\n- If both checks pass, return \`valid: true\` and an empty error string.`,
          starterCode: `// HTML available:
// <input id="emailInput" type="email" placeholder="Email" />
// <input id="passwordInput" type="password" placeholder="Password" />
// <button id="signupBtn">Sign Up</button>
// <p id="message"></p>

// Write a function called validateInput(email, password)
// It should return an object like { valid: true/false, error: "message" }
`,
          expectedCode: `function validateInput(email, password) {
  if (!email.includes("@")) {
    return { valid: false, error: "Please enter a valid email" };
  }
  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters" };
  }
  return { valid: true, error: "" };
}`,
          validationKeywords: ["validateInput", "includes", "@", "password.length", "valid", "error"],
          hint: `Start with \`function validateInput(email, password) {\`. Use \`if (!email.includes("@"))\` for the email check and \`if (password.length < 6)\` for the password check. Return an object with \`valid\` and \`error\` properties each time.`,
          explanation: `Great job! You just wrote your first validation function. Notice the pattern: check each condition, return early with an error if something is wrong, and only return success at the very end. This "fail fast" approach keeps your code clean and readable. Input validation like this runs instantly in the browser — no server call needed.`,
        },
        {
          instruction: `Now let's write the function that actually creates a new account. This is an \`async\` function because it talks to a server (Supabase) and we need to wait for the response.\n\nWrite an \`async function handleSignup()\` that:\n1. Gets the email and password values from the input fields using \`document.querySelector\`\n2. Calls your \`validateInput\` function — if it's not valid, show the error in the message element and return early\n3. Calls \`supabase.auth.signUp({ email, password })\` — this returns \`{ data, error }\`\n4. If there's an error, show \`error.message\`. Otherwise show a success message.`,
          starterCode: `// HTML available:
// <input id="emailInput" type="email" placeholder="Email" />
// <input id="passwordInput" type="password" placeholder="Password" />
// <button id="signupBtn">Sign Up</button>
// <p id="message"></p>

function validateInput(email, password) {
  if (!email.includes("@")) {
    return { valid: false, error: "Please enter a valid email" };
  }
  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters" };
  }
  return { valid: true, error: "" };
}

// Write async function handleSignup() below
`,
          expectedCode: `async function handleSignup() {
  const email = document.querySelector("#emailInput").value.trim();
  const password = document.querySelector("#passwordInput").value;
  const messageEl = document.querySelector("#message");

  const validation = validateInput(email, password);
  if (!validation.valid) {
    messageEl.textContent = validation.error;
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = "Signup successful! Check your email to confirm.";
  }
}`,
          validationKeywords: ["async", "handleSignup", "querySelector", "validateInput", "supabase.auth.signUp", "email", "password", "error"],
          hint: `Use \`const email = document.querySelector("#emailInput").value.trim();\` to get the email. Call \`validateInput(email, password)\` and check the \`.valid\` property. Then use \`const { data, error } = await supabase.auth.signUp({ email, password });\` for the actual signup.`,
          explanation: `You just wrote your first async auth function! The \`await\` keyword pauses execution until Supabase responds. The destructuring \`{ data, error }\` is a pattern you'll see everywhere in Supabase — every operation returns both a result and a potential error. Always check the error first before using the data.`,
        },
        {
          instruction: `Final step — we need to connect the button to our function. Right now, clicking "Sign Up" does nothing because no code is listening for the click.\n\nUse \`document.querySelector\` to grab the signup button, then call \`.addEventListener("click", handleSignup)\` on it. This tells the browser: "When this button is clicked, run the handleSignup function."`,
          starterCode: `// HTML available:
// <input id="emailInput" type="email" placeholder="Email" />
// <input id="passwordInput" type="password" placeholder="Password" />
// <button id="signupBtn">Sign Up</button>
// <p id="message"></p>

function validateInput(email, password) {
  if (!email.includes("@")) {
    return { valid: false, error: "Please enter a valid email" };
  }
  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters" };
  }
  return { valid: true, error: "" };
}

async function handleSignup() {
  const email = document.querySelector("#emailInput").value.trim();
  const password = document.querySelector("#passwordInput").value;
  const messageEl = document.querySelector("#message");

  const validation = validateInput(email, password);
  if (!validation.valid) {
    messageEl.textContent = validation.error;
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = "Signup successful! Check your email to confirm.";
  }
}

// Wire up the signupBtn — grab it with querySelector, then add a click listener
`,
          expectedCode: `const signupBtn = document.querySelector("#signupBtn");
signupBtn.addEventListener("click", handleSignup);`,
          validationKeywords: ["querySelector", "signupBtn", "addEventListener", "click", "handleSignup"],
          hint: `Use \`const signupBtn = document.querySelector("#signupBtn");\` to grab the button element, then \`signupBtn.addEventListener("click", handleSignup);\` to wire it up.`,
          explanation: `You've completed the full signup flow! Here's what happens when a user clicks the button: 1) The event listener fires handleSignup, 2) Input gets validated instantly in the browser, 3) If valid, the data goes to Supabase which hashes the password and stores the account, 4) The user sees a success or error message. This validate-then-submit pattern is used on virtually every form on the web.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the Supabase Auth signUp flow and what it returns",
          "Show input validation patterns for email and password",
          "Describe what happens server-side when signUp is called",
        ],
        studentMustDo: [
          "Write the validateInput function from scratch with your own validation rules",
          "Add a password confirmation field and validate it matches",
          "Test the signup with an intentionally weak password and verify your validation catches it",
        ],
        mustExplain: [
          "Why should you validate input on the client AND server side?",
          "What does Supabase do with the password — is it stored as plain text?",
          "What is the difference between authentication and authorization?",
        ],
      },
    },
    {
      id: 2,
      title: "Login Gate",
      briefing: `Login is how a returning user proves their identity. Unlike signup (which creates an account), login checks existing credentials.\n\nThe login flow:\n1. User sends their email and password\n2. Server finds the stored hash for that email\n3. Server hashes the submitted password and compares it to the stored hash\n4. If they match, the server returns a session token\n\nA session token is a proof-of-identity string — like a wristband at a concert. Once you have it, you don't need to show your ticket (password) again. The browser stores this token and sends it with every future request.\n\nSupabase uses signInWithPassword specifically for email/password login:\n  const { data, error } = await supabase.auth.signInWithPassword({\n    email,\n    password,\n  });\nOn success, data.user contains the user's info (email, id, metadata) and a session is automatically created in the browser.\n\nThe key difference: signup creates a new account and may require email confirmation. Login verifies an existing account and immediately grants access.\n\nReal-world use: Every "Log In" button on the web triggers this flow. The session token is why you stay logged into sites even after closing the tab — the browser remembers your wristband.`,
      description:
        "Implement a login flow using Supabase Auth. Create a `handleLogin` function that signs in with email/password. On success, redirect or show the user's email. On failure, show the error.",
      hint: "Use supabase.auth.signInWithPassword({ email, password }). The returned data.user contains user info like email. Check for error before accessing data.",
      starterCode: `// HTML available:
// <input id="loginEmail" type="email" placeholder="Email" />
// <input id="loginPassword" type="password" placeholder="Password" />
// <button id="loginBtn">Log In</button>
// <p id="loginMessage"></p>

// 1. Create async function handleLogin()
//    - Get email and password from inputs
//    - Call supabase.auth.signInWithPassword
//    - On success: display "Welcome back, <email>!"
//    - On error: display the error message

// 2. Wire up the loginBtn
`,
      solution: `async function handleLogin() {
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const messageEl = document.querySelector("#loginMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = \`Welcome back, \${data.user.email}!\`;
  }
}

const loginBtn = document.querySelector("#loginBtn");
loginBtn.addEventListener("click", handleLogin);`,
      validationKeywords: [
        "handleLogin",
        "signInWithPassword",
        "email",
        "password",
        "data.user",
        "addEventListener",
        "async",
        "await",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Time to build a login flow! Login is different from signup — instead of creating a new account, we're checking if an existing account matches the credentials.\n\nWrite an \`async function handleLogin()\` that:\n1. Grabs the email from \`#loginEmail\` and the password from \`#loginPassword\` using \`document.querySelector\`\n2. Also grabs the \`#loginMessage\` element to display feedback\n3. Calls \`supabase.auth.signInWithPassword({ email, password })\` and stores the result in \`{ data, error }\`\n\nDon't worry about handling success/error yet — we'll do that in the next step.`,
          starterCode: `// HTML available:
// <input id="loginEmail" type="email" placeholder="Email" />
// <input id="loginPassword" type="password" placeholder="Password" />
// <button id="loginBtn">Log In</button>
// <p id="loginMessage"></p>

// Write async function handleLogin() below
// Get the input values, then call supabase.auth.signInWithPassword
`,
          expectedCode: `async function handleLogin() {
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const messageEl = document.querySelector("#loginMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
}`,
          validationKeywords: ["async", "handleLogin", "querySelector", "signInWithPassword", "email", "password", "await"],
          hint: `Start with \`async function handleLogin() {\`. Use \`document.querySelector("#loginEmail").value.trim()\` to get the email. The key call is \`const { data, error } = await supabase.auth.signInWithPassword({ email, password });\`.`,
          explanation: `You've written the core login call! \`signInWithPassword\` is specifically for email/password login (Supabase has other methods for social logins like Google or GitHub). The \`await\` pauses until the server responds — it checks your password against the stored hash and either returns user data or an error.`,
        },
        {
          instruction: `Now let's handle what happens after the login attempt. We need two paths:\n- **Success**: Show a welcome message that includes the user's email (found in \`data.user.email\`)\n- **Error**: Show the error message from \`error.message\`\n\nAdd an \`if/else\` block inside your \`handleLogin\` function, after the \`signInWithPassword\` call. Check \`error\` first — if it exists, display it. Otherwise, show the welcome message using a template literal.`,
          starterCode: `// HTML available:
// <input id="loginEmail" type="email" placeholder="Email" />
// <input id="loginPassword" type="password" placeholder="Password" />
// <button id="loginBtn">Log In</button>
// <p id="loginMessage"></p>

async function handleLogin() {
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const messageEl = document.querySelector("#loginMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  // Add if/else to handle error vs success
  // On error: messageEl.textContent = error.message
  // On success: show "Welcome back, <email>!" using data.user.email
}
`,
          expectedCode: `async function handleLogin() {
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const messageEl = document.querySelector("#loginMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = \`Welcome back, \${data.user.email}!\`;
  }
}`,
          validationKeywords: ["error", "messageEl.textContent", "data.user.email", "if", "else", "Welcome"],
          hint: `After the signInWithPassword call, add: \`if (error) { messageEl.textContent = error.message; } else { messageEl.textContent = \\\`Welcome back, \\\${data.user.email}!\\\`; }\``,
          explanation: `Nice work! The "check error first" pattern is critical in auth flows. Common errors include wrong password, user not found, or network issues. On success, \`data.user\` contains the authenticated user's info — email, id, and metadata. The template literal with \`\${data.user.email}\` lets you personalize the welcome message.`,
        },
        {
          instruction: `Last step — connect the login button to your function. Just like in the signup mission, we need an event listener.\n\nGrab the \`#loginBtn\` element with \`querySelector\` and attach a \`"click"\` event listener that calls \`handleLogin\`.`,
          starterCode: `// HTML available:
// <input id="loginEmail" type="email" placeholder="Email" />
// <input id="loginPassword" type="password" placeholder="Password" />
// <button id="loginBtn">Log In</button>
// <p id="loginMessage"></p>

async function handleLogin() {
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value;
  const messageEl = document.querySelector("#loginMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
  } else {
    messageEl.textContent = \`Welcome back, \${data.user.email}!\`;
  }
}

// Wire up the loginBtn with addEventListener
`,
          expectedCode: `const loginBtn = document.querySelector("#loginBtn");
loginBtn.addEventListener("click", handleLogin);`,
          validationKeywords: ["querySelector", "loginBtn", "addEventListener", "click", "handleLogin"],
          hint: `Use \`const loginBtn = document.querySelector("#loginBtn");\` then \`loginBtn.addEventListener("click", handleLogin);\`. Same pattern as the signup mission!`,
          explanation: `Login flow complete! You now know both sides of the auth coin: signup (create account) and login (verify credentials). The key difference is the Supabase method — \`signUp\` vs \`signInWithPassword\`. On a successful login, the browser automatically receives and stores a session token, so future requests are authenticated without re-entering the password.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the signInWithPassword flow and session tokens",
          "Show how to handle success vs error states in auth",
          "Describe what data.user contains after login",
        ],
        studentMustDo: [
          "Write the handleLogin function from scratch",
          "Add a 'remember me' concept by logging session duration to the console",
          "Deliberately test with wrong credentials and verify the error message displays",
        ],
        mustExplain: [
          "What is a session token and where is it stored after login?",
          "What information does Supabase return in the data.user object?",
          "Why is signInWithPassword used instead of just signIn?",
        ],
      },
    },
    {
      id: 3,
      title: "Session Crystal",
      briefing: `A session is the server's way of remembering who you are between requests. HTTP is stateless — every request is independent — so sessions solve the problem of "who is this person making request #47?"\n\nChecking the session on page load:\n  const { data: { session } } = await supabase.auth.getSession();\nIf session is null, nobody is logged in. If it exists, session.user contains the current user's info.\n\nListening for auth changes in real-time:\n  supabase.auth.onAuthStateChange((event, session) => {\n    if (event === 'SIGNED_IN') { /* show dashboard */ }\n    if (event === 'SIGNED_OUT') { /* show login */ }\n  });\nThis works like a doorbell — instead of constantly checking "is someone at the door?", you get notified the moment something changes. Events include SIGNED_IN, SIGNED_OUT, and TOKEN_REFRESHED.\n\nSessions expire and refresh automatically. Supabase handles token rotation behind the scenes — when your access token expires (usually after 1 hour), it uses a refresh token to get a new one without bothering the user.\n\nReal-world use: Session management is why you stay logged into Gmail for weeks, but your bank logs you out after 15 minutes. Different apps set different expiry rules based on security needs.`,
      description:
        "Manage user sessions. Use `supabase.auth.getSession()` to check if a user is logged in on page load. Set up an `onAuthStateChange` listener to react to login/logout events and update the UI accordingly.",
      hint: "getSession() returns { data: { session } }. If session is null, no one is logged in. onAuthStateChange takes a callback: supabase.auth.onAuthStateChange((event, session) => { ... }).",
      starterCode: `// HTML available:
// <div id="authStatus"></div>
// <button id="logoutBtn" style="display:none">Log Out</button>

// 1. Create async function checkSession()
//    - Use supabase.auth.getSession()
//    - If session exists, show "Logged in as <email>"
//    - If not, show "Not logged in"
//    - Show/hide logoutBtn accordingly

// 2. Set up onAuthStateChange listener
//    - On SIGNED_IN: update UI to show user info
//    - On SIGNED_OUT: update UI to show logged out state

// 3. Create async function handleLogout()
//    - Call supabase.auth.signOut()

// 4. Call checkSession() on page load
`,
      solution: `async function checkSession() {
  const { data: { session } } = await supabase.auth.getSession();
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
}

supabase.auth.onAuthStateChange((event, session) => {
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (event === "SIGNED_IN" && session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else if (event === "SIGNED_OUT") {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
});

async function handleLogout() {
  await supabase.auth.signOut();
}

const logoutBtn = document.querySelector("#logoutBtn");
logoutBtn.addEventListener("click", handleLogout);

checkSession();`,
      validationKeywords: [
        "checkSession",
        "getSession",
        "onAuthStateChange",
        "SIGNED_IN",
        "SIGNED_OUT",
        "handleLogout",
        "signOut",
        "session",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Sessions let your app remember who's logged in. When a page loads, you need to check: "Is there an active session?" If yes, show the user's info. If not, show a logged-out state.\n\nWrite an \`async function checkSession()\` that:\n1. Calls \`supabase.auth.getSession()\` — this returns \`{ data: { session } }\` (use destructuring to grab it)\n2. Grabs the \`#authStatus\` element and the \`#logoutBtn\` element\n3. If \`session\` exists, set the status text to "Logged in as <email>" and show the logout button (\`style.display = "block"\`)\n4. If no session, set status to "Not logged in" and hide the logout button (\`style.display = "none"\`)`,
          starterCode: `// HTML available:
// <div id="authStatus"></div>
// <button id="logoutBtn" style="display:none">Log Out</button>

// Write async function checkSession() below
// Use supabase.auth.getSession() to check if anyone is logged in
`,
          expectedCode: `async function checkSession() {
  const { data: { session } } = await supabase.auth.getSession();
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
}`,
          validationKeywords: ["checkSession", "getSession", "session", "authStatus", "logoutBtn", "display", "textContent"],
          hint: `The destructuring looks like: \`const { data: { session } } = await supabase.auth.getSession();\`. Then check \`if (session)\` to decide what to show. Use \`session.user.email\` to get the email.`,
          explanation: `You just wrote a session check! The nested destructuring \`{ data: { session } }\` might look strange, but it's just pulling the \`session\` property out of the \`data\` object in one step. If the user has a valid token stored in the browser, \`session\` will contain their info. If not, it'll be null. This check should run every time a page loads.`,
        },
        {
          instruction: `The checkSession function runs once on page load, but what if the user logs in or out in another tab? We need to LISTEN for auth changes in real-time.\n\nSet up \`supabase.auth.onAuthStateChange\` — it takes a callback function with \`(event, session)\` parameters. Inside:\n- If \`event\` is \`"SIGNED_IN"\` and session exists, update the status and show the logout button\n- If \`event\` is \`"SIGNED_OUT"\`, show "Not logged in" and hide the logout button`,
          starterCode: `// HTML available:
// <div id="authStatus"></div>
// <button id="logoutBtn" style="display:none">Log Out</button>

async function checkSession() {
  const { data: { session } } = await supabase.auth.getSession();
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
}

// Set up onAuthStateChange listener below
// Listen for SIGNED_IN and SIGNED_OUT events
`,
          expectedCode: `supabase.auth.onAuthStateChange((event, session) => {
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (event === "SIGNED_IN" && session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else if (event === "SIGNED_OUT") {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
});`,
          validationKeywords: ["onAuthStateChange", "event", "session", "SIGNED_IN", "SIGNED_OUT", "statusEl", "logoutBtn"],
          hint: `Use \`supabase.auth.onAuthStateChange((event, session) => { ... });\`. Check \`event === "SIGNED_IN"\` and \`event === "SIGNED_OUT"\` to decide how to update the UI.`,
          explanation: `This is the "reactive" approach to auth. Instead of polling (asking "is anyone logged in?" over and over), you set up a listener that gets called automatically whenever the auth state changes. This pattern — subscribing to state changes — is fundamental in modern web development. It's the same concept as addEventListener but for auth events instead of clicks.`,
        },
        {
          instruction: `Now let's add the logout functionality and wire everything together.\n\n1. Write an \`async function handleLogout()\` that calls \`supabase.auth.signOut()\`\n2. Grab the \`#logoutBtn\` and add a click event listener that calls \`handleLogout\`\n3. Call \`checkSession()\` at the end so it runs when the page first loads`,
          starterCode: `// HTML available:
// <div id="authStatus"></div>
// <button id="logoutBtn" style="display:none">Log Out</button>

async function checkSession() {
  const { data: { session } } = await supabase.auth.getSession();
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
}

supabase.auth.onAuthStateChange((event, session) => {
  const statusEl = document.querySelector("#authStatus");
  const logoutBtn = document.querySelector("#logoutBtn");

  if (event === "SIGNED_IN" && session) {
    statusEl.textContent = \`Logged in as \${session.user.email}\`;
    logoutBtn.style.display = "block";
  } else if (event === "SIGNED_OUT") {
    statusEl.textContent = "Not logged in";
    logoutBtn.style.display = "none";
  }
});

// Write handleLogout, wire up the button, and call checkSession()
`,
          expectedCode: `async function handleLogout() {
  await supabase.auth.signOut();
}

const logoutBtn = document.querySelector("#logoutBtn");
logoutBtn.addEventListener("click", handleLogout);

checkSession();`,
          validationKeywords: ["handleLogout", "signOut", "addEventListener", "click", "checkSession"],
          hint: `Write \`async function handleLogout() { await supabase.auth.signOut(); }\`. Then grab the button with \`document.querySelector("#logoutBtn")\` and add an event listener. Finally, call \`checkSession();\` on its own line.`,
          explanation: `You've built a complete session management system! Here's the full picture: checkSession() runs on page load to set the initial state. onAuthStateChange listens for any changes after that. handleLogout lets the user end their session. When signOut() is called, it clears the token from the browser and triggers the SIGNED_OUT event, which your listener picks up and updates the UI automatically. Everything is connected!`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain session management and the getSession() method",
          "Show how onAuthStateChange works as an event listener",
          "Describe the auth state events (SIGNED_IN, SIGNED_OUT, etc.)",
        ],
        studentMustDo: [
          "Write the checkSession function and onAuthStateChange listener from scratch",
          "Add handling for a third auth event (e.g., TOKEN_REFRESHED)",
          "Log out and log back in while watching the auth state change events fire in the console",
        ],
        mustExplain: [
          "What is the difference between getSession() and getUser()?",
          "Why do you need onAuthStateChange — can't you just check the session once?",
          "What happens to the session when the user closes and reopens the browser tab?",
        ],
      },
    },
    {
      id: 4,
      title: "Route Guardian",
      briefing: `Protected routes are pages that only logged-in users can see. Try visiting your bank's dashboard without logging in — you'll get redirected to the login page. That's a route guard in action.\n\nThe guard pattern is simple:\n1. Check for a valid session\n2. If no session, redirect to login\n3. If session exists, show the content\n\n  async function requireAuth() {\n    const { data: { session } } = await supabase.auth.getSession();\n    if (!session) {\n      window.location.href = '/login';\n      return null;\n    }\n    return session.user;\n  }\n\nWhy check on every page load? Tokens expire. Users can manually clear cookies. Another tab might have logged out. You can never assume a session still exists just because it existed 5 minutes ago.\n\nClient-side vs server-side protection: Client-side guards (like this mission) improve UX by redirecting quickly, but they can be bypassed by a clever user. Server-side protection (checking the token on every API request) is the real security layer. In production, you need both.\n\nReal-world use: Every SaaS dashboard, admin panel, and user settings page uses this pattern. Without route guards, anyone could access sensitive pages just by typing in the URL.`,
      description:
        "Implement protected route logic. Create a function `requireAuth` that checks for a valid session and redirects to login if none exists. Create a `ProtectedPage` component-like function that only renders content for authenticated users.",
      hint: "Check the session first — if null, use window.location.href = '/login' to redirect. You can wrap page initialization in a function that only runs after auth is confirmed.",
      starterCode: `// 1. Create async function requireAuth()
//    - Check for active session
//    - If no session, redirect to '/login'
//    - If session exists, return the user object

// 2. Create async function initProtectedPage()
//    - Call requireAuth()
//    - If user returned, render the protected content
//    - Show user's email in a welcome message

// 3. Create function renderProtectedContent(user)
//    - Show content only authenticated users should see
//    - Include a logout button

// 4. Call initProtectedPage() on load
`,
      solution: `async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = "/login";
    return null;
  }

  return session.user;
}

async function initProtectedPage() {
  const user = await requireAuth();

  if (user) {
    renderProtectedContent(user);
  }
}

function renderProtectedContent(user) {
  const app = document.querySelector("#app");
  app.innerHTML = "";

  const h1 = document.createElement("h1");
  h1.textContent = "Welcome, " + user.email;

  const p = document.createElement("p");
  p.textContent = "This is protected content only visible to logged-in users.";

  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "Log Out";
  logoutBtn.addEventListener("click", async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  });

  app.appendChild(h1);
  app.appendChild(p);
  app.appendChild(logoutBtn);
}

initProtectedPage();`,
      validationKeywords: [
        "requireAuth",
        "initProtectedPage",
        "renderProtectedContent",
        "getSession",
        "window.location",
        "signOut",
        "async",
        "await",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Protected routes are pages that only logged-in users can see. The "guard" pattern is simple: check for a session, and if there isn't one, redirect to the login page.\n\nWrite an \`async function requireAuth()\` that:\n1. Calls \`supabase.auth.getSession()\` and destructures to get \`session\`\n2. If there's no session, redirects to \`"/login"\` using \`window.location.href\` and returns \`null\`\n3. If there IS a session, returns \`session.user\``,
          starterCode: `// Write async function requireAuth() below
// Check for a session — if none, redirect to "/login"
// If session exists, return the user object
`,
          expectedCode: `async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = "/login";
    return null;
  }

  return session.user;
}`,
          validationKeywords: ["requireAuth", "getSession", "session", "window.location.href", "/login", "return null", "session.user"],
          hint: `Start with \`async function requireAuth() {\`. Use the same \`getSession()\` destructuring pattern from the previous mission. Check \`if (!session)\` — if true, set \`window.location.href = "/login"\` and \`return null\`. Otherwise, \`return session.user\`.`,
          explanation: `This is the guard pattern — a single function that acts as a gatekeeper. By returning null when there's no session, any code that calls requireAuth knows to stop execution if it gets null back. The redirect sends the user to the login page. This same pattern is used in every web app that has private pages — dashboards, settings, admin panels, etc.`,
        },
        {
          instruction: `Now write the page initialization function. This is the function that runs when a protected page loads — it calls \`requireAuth()\` first, and only renders content if the user is authenticated.\n\nWrite an \`async function initProtectedPage()\` that:\n1. Calls \`await requireAuth()\` and stores the result in a \`user\` variable\n2. If \`user\` exists (is not null), calls \`renderProtectedContent(user)\` — we'll write that function next`,
          starterCode: `async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = "/login";
    return null;
  }

  return session.user;
}

// Write async function initProtectedPage() below
// Call requireAuth() and only render if user exists
`,
          expectedCode: `async function initProtectedPage() {
  const user = await requireAuth();

  if (user) {
    renderProtectedContent(user);
  }
}`,
          validationKeywords: ["initProtectedPage", "requireAuth", "user", "renderProtectedContent", "if", "await"],
          hint: `Write \`async function initProtectedPage() {\`. Inside, \`const user = await requireAuth();\`. Then \`if (user) { renderProtectedContent(user); }\`.`,
          explanation: `This two-function pattern (requireAuth + initProtectedPage) keeps your code clean. requireAuth is reusable across any page. initProtectedPage is specific to this page. If requireAuth redirects (because there's no session), the code after \`await requireAuth()\` never runs — the browser navigates away before it gets there.`,
        },
        {
          instruction: `Finally, write the \`renderProtectedContent\` function that builds the actual page content for authenticated users.\n\nWrite a \`function renderProtectedContent(user)\` that:\n1. Grabs the \`#app\` element and clears it with \`innerHTML = ""\`\n2. Creates an \`h1\` element with text "Welcome, " + user.email\n3. Creates a \`p\` element with some protected content text\n4. Creates a logout \`button\` with an event listener that calls \`supabase.auth.signOut()\` and redirects to \`"/login"\`\n5. Appends all elements to the app\n\nThen call \`initProtectedPage()\` at the bottom to start everything.`,
          starterCode: `async function requireAuth() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = "/login";
    return null;
  }

  return session.user;
}

async function initProtectedPage() {
  const user = await requireAuth();

  if (user) {
    renderProtectedContent(user);
  }
}

// Write function renderProtectedContent(user) below
// Build the page with a welcome message and logout button
// Then call initProtectedPage() to start
`,
          expectedCode: `function renderProtectedContent(user) {
  const app = document.querySelector("#app");
  app.innerHTML = "";

  const h1 = document.createElement("h1");
  h1.textContent = "Welcome, " + user.email;

  const p = document.createElement("p");
  p.textContent = "This is protected content only visible to logged-in users.";

  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "Log Out";
  logoutBtn.addEventListener("click", async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  });

  app.appendChild(h1);
  app.appendChild(p);
  app.appendChild(logoutBtn);
}

initProtectedPage();`,
          validationKeywords: ["renderProtectedContent", "querySelector", "createElement", "appendChild", "signOut", "window.location", "addEventListener", "initProtectedPage"],
          hint: `Use \`document.createElement\` to make each element, set its \`textContent\`, and use \`app.appendChild\` to add it. For the logout button, add a click listener with an async arrow function that calls \`await supabase.auth.signOut()\` then redirects.`,
          explanation: `You've built a complete protected route system! The flow is: page loads -> initProtectedPage runs -> requireAuth checks the session -> if authenticated, renderProtectedContent builds the page -> the logout button can end the session and redirect. This is exactly how real apps work — every dashboard, admin panel, and settings page uses this guard-then-render pattern.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain the protected route pattern and redirect logic",
          "Show how to check session before rendering a page",
          "Describe the concept of route guards in web applications",
        ],
        studentMustDo: [
          "Write the requireAuth function from scratch including the redirect",
          "Add a loading state that shows while the session check is in progress",
          "Test by manually clearing your session (localStorage) and verifying the redirect works",
        ],
        mustExplain: [
          "What is the difference between authentication and authorization?",
          "Why check the session on every page load instead of just at login?",
          "What would happen if you only checked auth on the client side but not the server?",
        ],
      },
    },
    {
      id: 5,
      title: "Profile Tome",
      briefing: `User profiles are separate from authentication. Auth handles security (email, password, tokens). Profiles hold user-facing data like display names, avatars, and bios.\n\nThe pattern: auth user -> profile data. The profiles table has an id column that matches the auth user's id, creating a one-to-one link.\n\nFetching a profile by user ID:\n  const { data: { user } } = await supabase.auth.getUser();\n  const { data: profile } = await supabase\n    .from('profiles')\n    .select('*')\n    .eq('id', user.id)\n    .single();\n\nThe .eq('id', user.id) filters to just this user's row. The .single() tells Supabase you expect exactly one result (not an array).\n\nUpdating profile data:\n  await supabase.from('profiles')\n    .update({ display_name: 'New Name', avatar_url: 'https://...' })\n    .eq('id', user.id);\n\nWhy separate profiles from auth? Security and separation of concerns. The auth system is locked down and managed by Supabase. The profiles table is your data — you control what fields exist, who can read them, and who can update them using Row Level Security.\n\nReal-world use: Every social platform separates auth from profiles. Your Twitter handle, bio, and avatar live in a profiles table. Your login credentials live in a completely separate, heavily secured auth system.`,
      description:
        "Build a user profile system. Fetch the current user's profile from a `profiles` table (linked by user id). Allow the user to update their display name and avatar URL. Save changes to the database.",
      hint: "Use supabase.auth.getUser() to get the current user's id. Then query the profiles table with .eq('id', user.id). Update with .update({ display_name, avatar_url }).eq('id', user.id).",
      starterCode: `// Table: profiles (id, display_name, avatar_url, bio)
// id matches the auth user's id

// HTML available:
// <input id="displayName" placeholder="Display Name" />
// <input id="avatarUrl" placeholder="Avatar URL" />
// <textarea id="bio" placeholder="Your bio..."></textarea>
// <button id="saveProfile">Save Profile</button>
// <div id="profileDisplay"></div>

// 1. Create async function getProfile()
//    - Get current user from supabase.auth.getUser()
//    - Fetch their profile from the profiles table
//    - Populate the form inputs with existing data

// 2. Create async function updateProfile(displayName, avatarUrl, bio)
//    - Get current user
//    - Update the profiles row matching the user id
//    - Show success/error message

// 3. Wire up saveProfile button and call getProfile on load
`,
      solution: `async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching profile:", error.message);
    return;
  }

  if (data) {
    document.querySelector("#displayName").value = data.display_name || "";
    document.querySelector("#avatarUrl").value = data.avatar_url || "";
    document.querySelector("#bio").value = data.bio || "";

    renderProfile(data);
  }
}

function renderProfile(profile) {
  const display = document.querySelector("#profileDisplay");
  display.innerHTML = "";

  const h2 = document.createElement("h2");
  h2.textContent = profile.display_name || "Anonymous";

  const img = document.createElement("img");
  img.src = profile.avatar_url || "";
  img.alt = "Avatar";

  const p = document.createElement("p");
  p.textContent = profile.bio || "No bio yet.";

  display.appendChild(h2);
  display.appendChild(img);
  display.appendChild(p);
}

async function updateProfile(displayName, avatarUrl, bio) {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: displayName,
      avatar_url: avatarUrl,
      bio: bio,
    })
    .eq("id", user.id);

  if (error) {
    console.error("Update error:", error.message);
  } else {
    await getProfile();
  }
}

const saveBtn = document.querySelector("#saveProfile");
saveBtn.addEventListener("click", async () => {
  const displayName = document.querySelector("#displayName").value.trim();
  const avatarUrl = document.querySelector("#avatarUrl").value.trim();
  const bio = document.querySelector("#bio").value.trim();

  await updateProfile(displayName, avatarUrl, bio);
});

getProfile();`,
      validationKeywords: [
        "getProfile",
        "updateProfile",
        "renderProfile",
        "getUser",
        "from",
        ".select(",
        ".update(",
        ".eq(",
        ".single()",
        "display_name",
        "avatar_url",
        "addEventListener",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `User profiles are separate from authentication. Auth handles who you are (email, password). Profiles hold what you want others to see (display name, avatar, bio).\n\nWrite an \`async function getProfile()\` that:\n1. Gets the current user with \`supabase.auth.getUser()\` — destructure to get \`user\` from \`data\`\n2. If no user, return early\n3. Queries the \`profiles\` table: \`supabase.from("profiles").select("*").eq("id", user.id).single()\`\n4. If data comes back, populate the form inputs (\`#displayName\`, \`#avatarUrl\`, \`#bio\`) with the profile values`,
          starterCode: `// Table: profiles (id, display_name, avatar_url, bio)
// id matches the auth user's id

// HTML available:
// <input id="displayName" placeholder="Display Name" />
// <input id="avatarUrl" placeholder="Avatar URL" />
// <textarea id="bio" placeholder="Your bio..."></textarea>
// <button id="saveProfile">Save Profile</button>
// <div id="profileDisplay"></div>

// Write async function getProfile() below
// Get the current user, then fetch their profile from the profiles table
`,
          expectedCode: `async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching profile:", error.message);
    return;
  }

  if (data) {
    document.querySelector("#displayName").value = data.display_name || "";
    document.querySelector("#avatarUrl").value = data.avatar_url || "";
    document.querySelector("#bio").value = data.bio || "";
  }
}`,
          validationKeywords: ["getProfile", "getUser", "from", "profiles", "select", ".eq(", "user.id", ".single()", "displayName", "avatarUrl", "bio"],
          hint: `Use \`const { data: { user } } = await supabase.auth.getUser();\` to get the user. Then chain: \`supabase.from("profiles").select("*").eq("id", user.id).single()\`. Use \`|| ""\` when setting input values to handle null fields gracefully.`,
          explanation: `You just fetched user-specific data from a database! The key is the \`.eq("id", user.id)\` — this filters the profiles table to only the row that matches the current user. The \`.single()\` tells Supabase you expect exactly one result (since each user has one profile), so it returns an object instead of an array. The \`|| ""\` fallback prevents "null" from showing up in empty inputs.`,
        },
        {
          instruction: `Now let's write the function to save profile changes. When the user edits their display name, avatar URL, or bio and clicks save, we need to update their row in the database.\n\nWrite an \`async function updateProfile(displayName, avatarUrl, bio)\` that:\n1. Gets the current user with \`getUser()\`\n2. If no user, return early\n3. Calls \`supabase.from("profiles").update({ display_name: displayName, avatar_url: avatarUrl, bio: bio }).eq("id", user.id)\`\n4. If there's an error, log it. Otherwise, call \`getProfile()\` to refresh the displayed data.`,
          starterCode: `// Table: profiles (id, display_name, avatar_url, bio)

// HTML available:
// <input id="displayName" placeholder="Display Name" />
// <input id="avatarUrl" placeholder="Avatar URL" />
// <textarea id="bio" placeholder="Your bio..."></textarea>
// <button id="saveProfile">Save Profile</button>
// <div id="profileDisplay"></div>

async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching profile:", error.message);
    return;
  }

  if (data) {
    document.querySelector("#displayName").value = data.display_name || "";
    document.querySelector("#avatarUrl").value = data.avatar_url || "";
    document.querySelector("#bio").value = data.bio || "";
  }
}

// Write async function updateProfile(displayName, avatarUrl, bio) below
`,
          expectedCode: `async function updateProfile(displayName, avatarUrl, bio) {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: displayName,
      avatar_url: avatarUrl,
      bio: bio,
    })
    .eq("id", user.id);

  if (error) {
    console.error("Update error:", error.message);
  } else {
    await getProfile();
  }
}`,
          validationKeywords: ["updateProfile", "getUser", "from", "profiles", ".update(", "display_name", "avatar_url", "bio", ".eq(", "user.id"],
          hint: `Structure it like getProfile but use \`.update({ display_name: displayName, avatar_url: avatarUrl, bio: bio })\` instead of \`.select("*")\`. Don't forget the \`.eq("id", user.id)\` — without it, you'd update EVERY profile in the table!`,
          explanation: `The \`.update()\` method works just like \`.select()\` but writes data instead of reading it. The \`.eq("id", user.id)\` filter is critical — it ensures you only update YOUR row. In a real app with Row Level Security (RLS) enabled, Supabase would block you from updating other users' profiles even if you tried. Calling \`getProfile()\` after a successful update refreshes the form with the saved data, confirming the save worked.`,
        },
        {
          instruction: `Last step — wire up the save button and load the profile when the page opens.\n\n1. Grab the \`#saveProfile\` button with \`querySelector\`\n2. Add a click event listener that reads the values from all three inputs, then calls \`updateProfile\` with those values\n3. Call \`getProfile()\` at the bottom so the form is pre-filled when the page loads`,
          starterCode: `// Table: profiles (id, display_name, avatar_url, bio)

// HTML available:
// <input id="displayName" placeholder="Display Name" />
// <input id="avatarUrl" placeholder="Avatar URL" />
// <textarea id="bio" placeholder="Your bio..."></textarea>
// <button id="saveProfile">Save Profile</button>
// <div id="profileDisplay"></div>

async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    console.error("Error fetching profile:", error.message);
    return;
  }

  if (data) {
    document.querySelector("#displayName").value = data.display_name || "";
    document.querySelector("#avatarUrl").value = data.avatar_url || "";
    document.querySelector("#bio").value = data.bio || "";
  }
}

async function updateProfile(displayName, avatarUrl, bio) {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return;

  const { error } = await supabase
    .from("profiles")
    .update({
      display_name: displayName,
      avatar_url: avatarUrl,
      bio: bio,
    })
    .eq("id", user.id);

  if (error) {
    console.error("Update error:", error.message);
  } else {
    await getProfile();
  }
}

// Wire up the saveProfile button and call getProfile() on load
`,
          expectedCode: `const saveBtn = document.querySelector("#saveProfile");
saveBtn.addEventListener("click", async () => {
  const displayName = document.querySelector("#displayName").value.trim();
  const avatarUrl = document.querySelector("#avatarUrl").value.trim();
  const bio = document.querySelector("#bio").value.trim();

  await updateProfile(displayName, avatarUrl, bio);
});

getProfile();`,
          validationKeywords: ["querySelector", "saveProfile", "addEventListener", "click", "displayName", "avatarUrl", "bio", "updateProfile", "getProfile"],
          hint: `Grab the button: \`const saveBtn = document.querySelector("#saveProfile");\`. Add a click listener with an async arrow function. Inside, read all three input values with \`.value.trim()\`, then \`await updateProfile(displayName, avatarUrl, bio);\`. Don't forget \`getProfile();\` at the end.`,
          explanation: `You've built a complete profile system! The pattern is: load data on page open (getProfile), let the user edit in a form, save changes on button click (updateProfile), and refresh to confirm. This read-edit-save cycle is the foundation of virtually every settings page, profile editor, and admin panel on the web. Combined with the auth skills from previous missions, you can now build apps where users sign up, log in, and manage their own data.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain how user profiles link to auth via the user ID",
          "Show the Supabase pattern for fetching and updating rows by ID",
          "Describe the .single() method and when to use it",
        ],
        studentMustDo: [
          "Write both getProfile and updateProfile functions from scratch",
          "Add a new profile field (e.g., `website` or `location`) and update the form to include it",
          "Implement optimistic UI — show the update immediately before the database confirms",
        ],
        mustExplain: [
          "How does the profiles table know which user it belongs to?",
          "What is Row Level Security and why does it matter for profile data?",
          "What happens if you try to update another user's profile with RLS enabled?",
        ],
      },
    },
  ],
  bossChallenge: {
    title: "The Guardian's Gate",
    briefing: `This is where everything comes together. A complete auth system is the security backbone of every web application, and it follows a clear pattern:\n\n1. Signup — creates an account and a profile row\n   supabase.auth.signUp({ email, password })\n   then insert into profiles with the new user's id\n\n2. Login — verifies credentials and creates a session\n   supabase.auth.signInWithPassword({ email, password })\n\n3. Session check — determines what the user sees\n   const { data: { session } } = await supabase.auth.getSession();\n   No session? Show the login form. Valid session? Show the dashboard.\n\n4. Profile data — personalizes the experience\n   Fetch from profiles table using session.user.id\n   Let users update their display name, avatar, bio\n\n5. Logout — clears the session and resets the UI\n   await supabase.auth.signOut();\n\nThe full flow: auth form -> signup/login -> session check -> protected content -> profile management -> logout. Each piece you built in the previous missions now connects into one cohesive system.\n\nonAuthStateChange ties it all together — it listens for SIGNED_IN and SIGNED_OUT events and switches between the auth form and dashboard automatically.\n\nReal-world use: This is exactly how production apps work. Every SaaS product, social network, and e-commerce site runs on this same pattern. Master this, and you understand how security works on the web.`,
    description:
      "Build a complete authentication system! Implement signup, login, session checking, a protected dashboard page, and a user profile — all wired together into one cohesive flow.",
    starterCode: `// === THE GUARDIAN'S GATE ===
// Complete Auth System with Profile

// HTML available:
// <div id="app"></div>

// Tables:
// - auth (managed by Supabase)
// - profiles (id, display_name, avatar_url, bio)

// 1. Create function renderAuthForm()
//    - Show signup/login form with email, password inputs
//    - Toggle between signup and login modes

// 2. Create async function handleSignup(email, password)
//    - Sign up, then create a profile row for the new user

// 3. Create async function handleLogin(email, password)
//    - Sign in and redirect to dashboard

// 4. Create async function renderDashboard()
//    - Check session (redirect to auth if none)
//    - Fetch and display user profile
//    - Show edit profile form
//    - Include logout button

// 5. Create async function handleProfileUpdate(updates)
//    - Update the profiles table

// 6. Create router logic
//    - Check session on load
//    - Show auth form if logged out
//    - Show dashboard if logged in

// 7. Set up onAuthStateChange to handle transitions
`,
    solution: `function renderAuthForm() {
  const app = document.querySelector("#app");
  let isLogin = true;

  function render() {
    app.innerHTML = \`
      <h1>\${isLogin ? "Log In" : "Sign Up"}</h1>
      <input id="email" type="email" placeholder="Email" />
      <input id="password" type="password" placeholder="Password" />
      <button id="authBtn">\${isLogin ? "Log In" : "Sign Up"}</button>
      <p id="toggleMode">\${isLogin ? "Need an account? Sign up" : "Have an account? Log in"}</p>
      <p id="authMessage"></p>
    \`;

    document.querySelector("#authBtn").addEventListener("click", async () => {
      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value;

      if (isLogin) {
        await handleLogin(email, password);
      } else {
        await handleSignup(email, password);
      }
    });

    document.querySelector("#toggleMode").addEventListener("click", () => {
      isLogin = !isLogin;
      render();
    });
  }

  render();
}

async function handleSignup(email, password) {
  const messageEl = document.querySelector("#authMessage");

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    messageEl.textContent = error.message;
    return;
  }

  // Create profile for new user
  if (data.user) {
    await supabase.from("profiles").insert({
      id: data.user.id,
      display_name: email.split("@")[0],
      avatar_url: "",
      bio: "",
    });
  }

  messageEl.textContent = "Check your email to confirm your account!";
}

async function handleLogin(email, password) {
  const messageEl = document.querySelector("#authMessage");

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    messageEl.textContent = error.message;
    return;
  }

  renderDashboard();
}

async function renderDashboard() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    renderAuthForm();
    return;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  const app = document.querySelector("#app");
  app.innerHTML = \`
    <h1>Dashboard</h1>
    <p>Welcome, \${session.user.email}</p>
    <h2>Your Profile</h2>
    <input id="displayName" value="\${profile?.display_name || ""}" placeholder="Display Name" />
    <input id="avatarUrl" value="\${profile?.avatar_url || ""}" placeholder="Avatar URL" />
    <textarea id="bio" placeholder="Bio...">\${profile?.bio || ""}</textarea>
    <button id="saveProfile">Save Profile</button>
    <button id="logoutBtn">Log Out</button>
    <p id="dashMessage"></p>
  \`;

  document.querySelector("#saveProfile").addEventListener("click", async () => {
    const updates = {
      display_name: document.querySelector("#displayName").value.trim(),
      avatar_url: document.querySelector("#avatarUrl").value.trim(),
      bio: document.querySelector("#bio").value.trim(),
    };
    await handleProfileUpdate(session.user.id, updates);
  });

  document.querySelector("#logoutBtn").addEventListener("click", async () => {
    await supabase.auth.signOut();
  });
}

async function handleProfileUpdate(userId, updates) {
  const { error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId);

  const msg = document.querySelector("#dashMessage");
  if (error) {
    msg.textContent = "Error saving profile: " + error.message;
  } else {
    msg.textContent = "Profile saved!";
  }
}

// Router logic
supabase.auth.onAuthStateChange((event, session) => {
  if (event === "SIGNED_IN") {
    renderDashboard();
  } else if (event === "SIGNED_OUT") {
    renderAuthForm();
  }
});

// Initial load
async function init() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    renderDashboard();
  } else {
    renderAuthForm();
  }
}

init();`,
    validationKeywords: [
      "renderAuthForm",
      "handleSignup",
      "handleLogin",
      "renderDashboard",
      "handleProfileUpdate",
      "signUp",
      "signInWithPassword",
      "getSession",
      "signOut",
      "onAuthStateChange",
      "from",
      ".insert(",
      ".update(",
      ".select(",
      ".eq(",
      "addEventListener",
      "profiles",
    ],
    xp: 500,
    portfolioProject: {
      title: "Secure Console",
      description:
        "Build a standalone Secure Console — a web application with full authentication, protected routes, and a user profile system. Only authenticated users can access the main content. This project proves you can implement signup, login, session management, route protection, and user profiles in a real deployed application.",
      requirements: [
        "Supabase Auth for signup and login (email/password)",
        "A public landing page that unauthenticated users see",
        "A protected dashboard that only logged-in users can access",
        "Session persistence — users stay logged in across page refreshes",
        "A user profile page where users can view and edit their display name",
        "A working logout button that clears the session and redirects to the landing page",
        "Row Level Security so users can only access their own data",
        "Deployed to Vercel (or similar) with a working public URL",
      ],
      deploymentInstructions:
        "Create a new project with Supabase Auth. Build login/signup forms, protected routes, and a profile editor. Set up RLS policies. Configure Supabase redirect URLs for your deployed domain. Deploy to Vercel and submit the live URL below.",
      xp: 1000,
    },
  },
};

// ============================================================
// Level 5 — The Launch Pad
// ============================================================

const level5: Level = {
  id: 5,
  title: "The Launch Pad",
  description:
    "You've built it — now ship it. Master the final stretch: environment config, build pipelines, deployment, domains, and monitoring. Your code is ready to meet the world.",
  icon: "🚀",
  learningGoal:
    "Learn environment variables, build processes, Vercel deployment, custom domains, and basic monitoring/logging.",
  realWorldExplanation:
    "Code that never ships is code that never matters. Every dev team deploys regularly. Understanding CI/CD, env vars, and monitoring separates junior devs from professional ones. This is how you go from 'it works on my machine' to 'it's live in production.'",
  xpPerMission: 100,
  bossXp: 500,
  requiredXp: 2000,
  referenceLinks: [
    { label: "Vercel Docs: Deploying", url: "https://vercel.com/docs/deployments/overview" },
    { label: "Vercel Docs: Environment Variables", url: "https://vercel.com/docs/projects/environment-variables" },
    { label: "Next.js Docs: Deployment", url: "https://nextjs.org/docs/app/building-your-application/deploying" },
    { label: "Next.js Docs: next.config.js", url: "https://nextjs.org/docs/app/api-reference/config/next-config-js" },
    { label: "Vercel Docs: Custom Domains", url: "https://vercel.com/docs/projects/domains" },
  ],
  missions: [
    {
      id: 1,
      title: "Vault of Secrets",
      briefing: `Environment variables are configuration values stored OUTSIDE your code. Instead of writing your API key directly in a file, you store it in a special .env file that your app reads at runtime.\n\nWhy? Because secrets like API keys should NEVER be in your source code. Anyone reading your GitHub repo could steal them. Imagine pushing your database password to a public repo — bots scan GitHub for exactly this.\n\nHow it works in Node.js/Next.js:\n- Create a .env.local file: SUPABASE_URL=https://xyz.supabase.co\n- Access it in code: process.env.SUPABASE_URL\n- The dotenv library loads .env files automatically (Next.js does this built-in)\n\nNext.js has a special rule: variables prefixed with NEXT_PUBLIC_ are exposed to the browser (client-safe). Variables WITHOUT that prefix are server-only — they never reach the browser.\n\nExample:\n  NEXT_PUBLIC_APP_NAME=DevQuest    // visible in browser, not secret\n  SUPABASE_SERVICE_KEY=secret123   // server only, never sent to client\n\n.env files go in .gitignore so they never get committed. Each developer (and each deployment environment) has their own copy with their own values. This is how every professional team handles configuration.`,
      description:
        "Set up environment variables properly. Create a config module that reads from process.env, provides defaults, and validates that required variables exist. Never hardcode secrets!",
      hint: "Access env vars with process.env.VARIABLE_NAME. Create a config object that reads them. Throw an error if a required one is missing. Use .env files locally with dotenv.",
      starterCode: `// 1. Create a config object that reads these env vars:
//    - SUPABASE_URL (required)
//    - SUPABASE_ANON_KEY (required)
//    - APP_NAME (optional, default: "Dev Quest")
//    - NODE_ENV (optional, default: "development")

// 2. Create a function validateConfig(config)
//    - Check that all required vars are present
//    - Throw descriptive errors if any are missing

// 3. Export the validated config

// IMPORTANT: Show how a .env file should look (as a comment)
`,
      solution: `// .env file should contain:
// SUPABASE_URL=https://your-project.supabase.co
// SUPABASE_ANON_KEY=your-anon-key-here
// APP_NAME=Dev Quest
// NODE_ENV=development

const config = {
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  appName: process.env.APP_NAME || "Dev Quest",
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
};

function validateConfig(cfg) {
  const required = ["supabaseUrl", "supabaseAnonKey"];
  const missing = required.filter(key => !cfg[key]);

  if (missing.length > 0) {
    throw new Error(
      \`Missing required environment variables: \${missing.join(", ")}. Check your .env file.\`
    );
  }

  return cfg;
}

const validatedConfig = validateConfig(config);

export default validatedConfig;`,
      validationKeywords: [
        "process.env",
        "SUPABASE_URL",
        "SUPABASE_ANON_KEY",
        "validateConfig",
        "config",
        "throw",
        "Error",
        "export",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Environment variables let you store configuration OUTSIDE your code. Instead of writing a secret API key directly in your file, you read it from the environment at runtime using \`process.env\`.

Create a config object that reads environment variables. Some are required (like your database URL), and some are optional with fallback defaults.

Type this:
\`\`\`
const config = {
  supabaseUrl: process.env.SUPABASE_URL,
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  appName: process.env.APP_NAME || "Dev Quest",
  nodeEnv: process.env.NODE_ENV || "development",
};
\`\`\``,
          starterCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\n// Create a config object that reads from process.env:\n`,
          expectedCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\nconst config = {\n  supabaseUrl: process.env.SUPABASE_URL,\n  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,\n  appName: process.env.APP_NAME || "Dev Quest",\n  nodeEnv: process.env.NODE_ENV || "development",\n};`,
          validationKeywords: ["process.env", "SUPABASE_URL", "SUPABASE_ANON_KEY", "config"],
          hint: `Use process.env.VARIABLE_NAME to read each variable. For optional ones, use || to provide a default: process.env.APP_NAME || "Dev Quest"`,
          explanation: `Nice! Your config object reads values from the environment instead of hardcoding them. The \`||\` operator provides fallback defaults for optional variables — if process.env.APP_NAME is undefined, it falls back to "Dev Quest". Required variables like SUPABASE_URL have no default because your app cannot work without them.`,
        },
        {
          instruction: `Now write a \`validateConfig\` function that checks whether required environment variables are actually set. If any are missing, throw a descriptive error so the developer knows exactly what to fix.

Type this below your config object:
\`\`\`
function validateConfig(cfg) {
  const required = ["supabaseUrl", "supabaseAnonKey"];
  const missing = required.filter(key => !cfg[key]);

  if (missing.length > 0) {
    throw new Error(
      \\\`Missing required environment variables: \\\${missing.join(", ")}. Check your .env file.\\\`
    );
  }

  return cfg;
}
\`\`\``,
          starterCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\nconst config = {\n  supabaseUrl: process.env.SUPABASE_URL,\n  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,\n  appName: process.env.APP_NAME || "Dev Quest",\n  nodeEnv: process.env.NODE_ENV || "development",\n};\n\n// Write a function that validates all required config vars exist:\n`,
          expectedCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\nconst config = {\n  supabaseUrl: process.env.SUPABASE_URL,\n  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,\n  appName: process.env.APP_NAME || "Dev Quest",\n  nodeEnv: process.env.NODE_ENV || "development",\n};\n\nfunction validateConfig(cfg) {\n  const required = ["supabaseUrl", "supabaseAnonKey"];\n  const missing = required.filter(key => !cfg[key]);\n\n  if (missing.length > 0) {\n    throw new Error(\n      \`Missing required environment variables: \${missing.join(", ")}. Check your .env file.\`\n    );\n  }\n\n  return cfg;\n}`,
          validationKeywords: ["validateConfig", "required", "missing", "filter", "throw", "Error"],
          hint: `List the required keys in an array, then use .filter() to find which ones are falsy (missing) in the config object. If any are missing, throw an Error with their names.`,
          explanation: `Your validateConfig function acts as a safety net. It runs at startup and crashes immediately with a helpful message if anything is missing — much better than a mysterious error 10 minutes later when something tries to use a missing URL. The .filter(key => !cfg[key]) trick checks each required key and collects the missing ones.`,
        },
        {
          instruction: `Finally, export the validated config so other files can import it. Also add a comment showing what a \`.env\` file should look like — this helps other developers set up the project.

Type this below your validateConfig function:
\`\`\`
const validatedConfig = validateConfig(config);

export default validatedConfig;

// .env file should contain:
// SUPABASE_URL=https://your-project.supabase.co
// SUPABASE_ANON_KEY=your-anon-key-here
// APP_NAME=Dev Quest
// NODE_ENV=development
\`\`\``,
          starterCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\nconst config = {\n  supabaseUrl: process.env.SUPABASE_URL,\n  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,\n  appName: process.env.APP_NAME || "Dev Quest",\n  nodeEnv: process.env.NODE_ENV || "development",\n};\n\nfunction validateConfig(cfg) {\n  const required = ["supabaseUrl", "supabaseAnonKey"];\n  const missing = required.filter(key => !cfg[key]);\n\n  if (missing.length > 0) {\n    throw new Error(\n      \`Missing required environment variables: \${missing.join(", ")}. Check your .env file.\`\n    );\n  }\n\n  return cfg;\n}\n\n// Export the validated config and show what a .env file looks like:\n`,
          expectedCode: `// Environment variables live outside your code — in .env files locally,\n// or in your hosting dashboard for production.\n// Access them with process.env.VARIABLE_NAME\n\nconst config = {\n  supabaseUrl: process.env.SUPABASE_URL,\n  supabaseAnonKey: process.env.SUPABASE_ANON_KEY,\n  appName: process.env.APP_NAME || "Dev Quest",\n  nodeEnv: process.env.NODE_ENV || "development",\n};\n\nfunction validateConfig(cfg) {\n  const required = ["supabaseUrl", "supabaseAnonKey"];\n  const missing = required.filter(key => !cfg[key]);\n\n  if (missing.length > 0) {\n    throw new Error(\n      \`Missing required environment variables: \${missing.join(", ")}. Check your .env file.\`\n    );\n  }\n\n  return cfg;\n}\n\nconst validatedConfig = validateConfig(config);\n\nexport default validatedConfig;\n\n// .env file should contain:\n// SUPABASE_URL=https://your-project.supabase.co\n// SUPABASE_ANON_KEY=your-anon-key-here\n// APP_NAME=Dev Quest\n// NODE_ENV=development`,
          validationKeywords: ["validatedConfig", "validateConfig", "export", "default", ".env"],
          hint: `Call validateConfig(config) to run the validation, store the result, then use "export default" to make it available to other files.`,
          explanation: `This is the module pattern in action. By exporting the validated config, any file that imports it gets a config object that is guaranteed to have all required values. The .env comment serves as documentation — when a new developer clones the project, they know exactly which variables to set up. In a real project, you would also create a .env.example file (committed to Git) with placeholder values.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain why environment variables exist and how process.env works",
          "Show .env file format and the dotenv loading pattern",
          "Describe the difference between public and secret env vars",
        ],
        studentMustDo: [
          "Write the config object and validation function from scratch",
          "Create a real .env.local file in a test project and verify process.env reads it",
          "Intentionally leave out a required variable and confirm your validation throws an error",
        ],
        mustExplain: [
          "Why should secrets never be hardcoded in source code?",
          "What is the difference between NEXT_PUBLIC_ prefixed env vars and private ones?",
          "What happens to .env files when you push to GitHub — should they be committed?",
        ],
      },
    },
    {
      id: 2,
      title: "Build Forge",
      briefing: `A build process takes your human-readable source code and transforms it into optimized production code that browsers and servers can run efficiently.\n\nHere is what happens during a build:\n1. TypeScript -> JavaScript: Browsers do not understand TypeScript, so the compiler strips type annotations and converts it to plain JS.\n2. Bundling: Your app might have hundreds of files with imports. The bundler combines them into a few optimized files.\n3. Minification: Removes whitespace, comments, and shortens variable names. A 100KB file might shrink to 30KB.\n4. Tree-shaking: If you import one function from a library, tree-shaking removes the rest you never used.\n\nYour package.json scripts section defines how to run these steps:\n  "scripts": {\n    "dev": "next dev",       // Fast mode — skips optimization, has hot reload\n    "build": "next build",   // Production — runs ALL optimizations\n    "start": "next start"    // Serves the production build\n  }\n\nDev mode skips optimization for speed — you want instant feedback while coding. Production builds optimize everything for performance — your users need fast load times, not fast rebuilds.\n\nWhen you run npm run build, watch the output. It tells you exactly what it compiled, how big each page is, and if anything went wrong.`,
      description:
        "Configure a build process. Set up package.json scripts for dev, build, and start. Understand what a build step does: transpiling TypeScript, bundling, and optimizing. Write a basic build configuration.",
      hint: "Package.json scripts are key-value pairs under \"scripts\". Common ones: \"dev\": \"next dev\", \"build\": \"next build\", \"start\": \"next start\". The build step compiles your code for production.",
      starterCode: `// 1. Write a package.json scripts section with:
//    - "dev": starts the development server
//    - "build": creates a production build
//    - "start": runs the production server
//    - "lint": runs the linter
//    - "type-check": runs TypeScript compiler check

// 2. Create a simple next.config.js (or vite.config.ts)
//    with basic settings

// 3. Create a checklist function that verifies build readiness
//    - Check if required env vars are set
//    - Check if dependencies are installed (node_modules exists)
//    - Return a status report
`,
      solution: `// package.json scripts:
const packageScripts = {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "type-check": "tsc --noEmit",
  "preview": "next build && next start",
};

// next.config.js
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["your-domain.com"],
  },
  env: {
    APP_NAME: process.env.APP_NAME,
  },
};

// Build readiness checker
const fs = require("fs");
const path = require("path");

function checkBuildReadiness() {
  const checks = [];

  // Check env vars
  const requiredEnv = ["SUPABASE_URL", "SUPABASE_ANON_KEY"];
  requiredEnv.forEach(envVar => {
    checks.push({
      name: \`Env: \${envVar}\`,
      passed: !!process.env[envVar],
    });
  });

  // Check node_modules
  const nodeModulesExist = fs.existsSync(
    path.join(process.cwd(), "node_modules")
  );
  checks.push({
    name: "Dependencies installed",
    passed: nodeModulesExist,
  });

  // Check package.json exists
  const packageExists = fs.existsSync(
    path.join(process.cwd(), "package.json")
  );
  checks.push({
    name: "package.json exists",
    passed: packageExists,
  });

  const allPassed = checks.every(c => c.passed);

  console.log("Build Readiness Report:");
  checks.forEach(c => {
    console.log(\`  \${c.passed ? "PASS" : "FAIL"}: \${c.name}\`);
  });
  console.log(\`\\nStatus: \${allPassed ? "READY" : "NOT READY"}\`);

  return { checks, allPassed };
}

module.exports = { checkBuildReadiness, nextConfig };`,
      validationKeywords: [
        "dev",
        "build",
        "start",
        "lint",
        "nextConfig",
        "checkBuildReadiness",
        "process.env",
        "node_modules",
        "package.json",
        "checks",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `In every Node.js project, \`package.json\` has a "scripts" section that defines commands you can run with \`npm run <name>\`. These are shortcuts for common tasks like starting a dev server, building for production, or running a linter.

Create a scripts object with the standard commands for a Next.js project:
\`\`\`
const packageScripts = {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
};
\`\`\``,
          starterCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\n// Create a packageScripts object with dev, build, start, and lint commands:\n`,
          expectedCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\nconst packageScripts = {\n  "dev": "next dev",\n  "build": "next build",\n  "start": "next start",\n  "lint": "next lint",\n};`,
          validationKeywords: ["packageScripts", "dev", "build", "start", "lint", "next"],
          hint: `Each script is a key-value pair. The key is what you type after "npm run", and the value is the actual command that runs. For Next.js, the commands start with "next".`,
          explanation: `These four scripts cover the core workflow. "dev" starts a fast development server with hot reload. "build" creates an optimized production bundle (minified, tree-shaken). "start" serves that production bundle. "lint" checks your code for common mistakes. You run them with npm run dev, npm run build, etc.`,
        },
        {
          instruction: `Now create a \`nextConfig\` object. This is what goes in your \`next.config.js\` file to customize how Next.js builds your app. You can enable strict mode, allow image domains, and expose specific environment variables.

Type this below your packageScripts:
\`\`\`
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ["your-domain.com"],
  },
  env: {
    APP_NAME: process.env.APP_NAME,
  },
};
\`\`\``,
          starterCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\nconst packageScripts = {\n  "dev": "next dev",\n  "build": "next build",\n  "start": "next start",\n  "lint": "next lint",\n};\n\n// Create a nextConfig object for next.config.js:\n`,
          expectedCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\nconst packageScripts = {\n  "dev": "next dev",\n  "build": "next build",\n  "start": "next start",\n  "lint": "next lint",\n};\n\nconst nextConfig = {\n  reactStrictMode: true,\n  images: {\n    domains: ["your-domain.com"],\n  },\n  env: {\n    APP_NAME: process.env.APP_NAME,\n  },\n};`,
          validationKeywords: ["nextConfig", "reactStrictMode", "images", "domains", "env", "process.env"],
          hint: `nextConfig is a plain object. reactStrictMode: true enables extra checks during development. The images.domains array lists which external domains can serve images. The env section exposes environment variables to your app.`,
          explanation: `The next.config.js file controls your build. reactStrictMode catches common bugs during development. The images.domains whitelist prevents loading images from untrusted sources. The env section makes specific environment variables available in your code — only the ones you explicitly list get included in the build.`,
        },
        {
          instruction: `Finally, write a \`checkBuildReadiness\` function that verifies everything is in place before you build. It should check for required environment variables and whether dependencies are installed (node_modules folder exists).

Type this below your nextConfig:
\`\`\`
function checkBuildReadiness() {
  const checks = [];

  const requiredEnv = ["SUPABASE_URL", "SUPABASE_ANON_KEY"];
  requiredEnv.forEach(envVar => {
    checks.push({
      name: envVar,
      passed: !!process.env[envVar],
    });
  });

  checks.push({
    name: "node_modules exists",
    passed: true, // In real code: fs.existsSync("node_modules")
  });

  const allPassed = checks.every(c => c.passed);
  return { checks, allPassed };
}
\`\`\``,
          starterCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\nconst packageScripts = {\n  "dev": "next dev",\n  "build": "next build",\n  "start": "next start",\n  "lint": "next lint",\n};\n\nconst nextConfig = {\n  reactStrictMode: true,\n  images: {\n    domains: ["your-domain.com"],\n  },\n  env: {\n    APP_NAME: process.env.APP_NAME,\n  },\n};\n\n// Write a function that checks if the project is ready to build:\n`,
          expectedCode: `// package.json "scripts" define commands you run with npm.\n// For example: npm run dev, npm run build, npm run start\n\nconst packageScripts = {\n  "dev": "next dev",\n  "build": "next build",\n  "start": "next start",\n  "lint": "next lint",\n};\n\nconst nextConfig = {\n  reactStrictMode: true,\n  images: {\n    domains: ["your-domain.com"],\n  },\n  env: {\n    APP_NAME: process.env.APP_NAME,\n  },\n};\n\nfunction checkBuildReadiness() {\n  const checks = [];\n\n  const requiredEnv = ["SUPABASE_URL", "SUPABASE_ANON_KEY"];\n  requiredEnv.forEach(envVar => {\n    checks.push({\n      name: envVar,\n      passed: !!process.env[envVar],\n    });\n  });\n\n  checks.push({\n    name: "node_modules exists",\n    passed: true,\n  });\n\n  const allPassed = checks.every(c => c.passed);\n  return { checks, allPassed };\n}`,
          validationKeywords: ["checkBuildReadiness", "checks", "requiredEnv", "process.env", "allPassed", "every"],
          hint: `Create an empty checks array. Loop through required env var names, pushing an object with name and passed (use !! to convert to boolean). Then use .every() to check if all passed.`,
          explanation: `This pre-deploy validation pattern is used by professional teams. Before running "npm run build", you verify that environment variables are set and dependencies are installed. The !! operator converts any value to a boolean (undefined becomes false, a string becomes true). The .every() method returns true only if ALL checks passed. Running this before a build saves you from deploying a broken app.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain what a build step does (transpiling, bundling, optimizing)",
          "Show common package.json scripts for Next.js",
          "Describe the difference between dev mode and production builds",
        ],
        studentMustDo: [
          "Run `npm run build` on a real project and read the output",
          "Add a custom script to package.json and run it with `npm run`",
          "Intentionally introduce a TypeScript error and observe how the build catches it",
        ],
        mustExplain: [
          "What is the difference between `npm run dev` and `npm run build` + `npm start`?",
          "Why does a production build need to compile TypeScript but dev mode doesn't always?",
          "What does a linter do and why run it before deploying?",
        ],
      },
    },
    {
      id: 3,
      title: "Vercel Warp Gate",
      briefing: `Vercel is a hosting platform that automatically builds and deploys your web app. You push code, and minutes later it is live on the internet with a real URL.\n\nThe deployment flow works like this:\n1. You push code to GitHub\n2. Vercel detects the change (it watches your repo)\n3. Vercel runs your build command (npm run build)\n4. The built files are deployed to a global CDN (servers worldwide)\n5. You get a URL like your-app-abc123.vercel.app\n\nvercel.json configures your deployment — build settings, redirects, security headers. But Vercel auto-detects Next.js, so you often need very little config.\n\nEnvironment variables work differently on Vercel than locally. You do NOT upload .env files. Instead, you set variables in the Vercel dashboard (Project Settings > Environment Variables). Vercel injects them at build time.\n\nTwo types of deployments:\n- Preview: Every pull request gets its own URL for testing. Temporary.\n- Production: Your main branch deploys to your real domain. This is what users see.\n\nThis push-to-deploy workflow means you never manually copy files to a server. Git push is your deploy button.`,
      description:
        "Deploy to Vercel. Write a vercel.json configuration file. Understand the deployment flow: push to Git, Vercel detects, builds, and deploys. Set up environment variables in the Vercel dashboard.",
      hint: "vercel.json configures your deployment. Key fields: builds, routes, env. Vercel auto-detects Next.js projects. Environment variables are set in the Vercel project settings, not in code.",
      starterCode: `// 1. Create a vercel.json configuration with:
//    - Build settings for a Next.js app
//    - Redirect rules (www to non-www)
//    - Headers for security

// 2. Create a deployment checklist function
//    That documents every step to deploy

// 3. Create a function that generates the Vercel
//    environment variable setup instructions
`,
      solution: `// vercel.json
const vercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  outputDirectory: ".next",
  redirects: [
    {
      source: "/:path((?!api).*)",
      has: [{ type: "host", value: "www.yourdomain.com" }],
      destination: "https://yourdomain.com/:path",
      permanent: true,
    },
  ],
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-XSS-Protection", value: "1; mode=block" },
      ],
    },
  ],
};

function getDeploymentChecklist() {
  const steps = [
    "1. Push code to GitHub repository",
    "2. Connect repo to Vercel (vercel.com/new)",
    "3. Select the repository and branch",
    "4. Configure environment variables in Vercel dashboard",
    "5. Set framework preset to Next.js",
    "6. Click Deploy and wait for build",
    "7. Verify deployment at the preview URL",
    "8. If all good, promote to production",
  ];

  console.log("Deployment Checklist:");
  steps.forEach(step => console.log(\`  \${step}\`));

  return steps;
}

function getEnvVarInstructions() {
  const envVars = [
    { name: "SUPABASE_URL", description: "Your Supabase project URL", required: true },
    { name: "SUPABASE_ANON_KEY", description: "Supabase anonymous/public key", required: true },
    { name: "NEXT_PUBLIC_APP_URL", description: "Your production URL", required: true },
    { name: "NODE_ENV", description: "Set to production", required: false },
  ];

  console.log("Environment Variables for Vercel:");
  envVars.forEach(v => {
    console.log(\`  \${v.required ? "[REQUIRED]" : "[OPTIONAL]"} \${v.name}: \${v.description}\`);
  });

  return envVars;
}

module.exports = { vercelConfig, getDeploymentChecklist, getEnvVarInstructions };`,
      validationKeywords: [
        "vercelConfig",
        "framework",
        "buildCommand",
        "redirects",
        "headers",
        "getDeploymentChecklist",
        "getEnvVarInstructions",
        "SUPABASE_URL",
        "environment",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Vercel uses a \`vercel.json\` file to configure your deployment. The most important settings tell Vercel what framework you are using and how to build your app.

Create a vercelConfig object with the basic deployment settings:
\`\`\`
const vercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  outputDirectory: ".next",
};
\`\`\``,
          starterCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\n// Create a vercelConfig object with framework, buildCommand, and outputDirectory:\n`,
          expectedCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\nconst vercelConfig = {\n  framework: "nextjs",\n  buildCommand: "npm run build",\n  outputDirectory: ".next",\n};`,
          validationKeywords: ["vercelConfig", "framework", "nextjs", "buildCommand", "outputDirectory"],
          hint: `The framework tells Vercel which preset to use. buildCommand is the npm script Vercel runs to build your app. outputDirectory is where the built files end up (.next for Next.js).`,
          explanation: `These three settings are the foundation of your Vercel config. "framework" tells Vercel to use its Next.js optimizations. "buildCommand" is the exact command Vercel runs during deployment — the same "npm run build" you use locally. "outputDirectory" tells Vercel where to find the compiled files. Vercel can auto-detect all of this, but being explicit prevents surprises.`,
        },
        {
          instruction: `Now write a \`getDeploymentChecklist\` function that returns the step-by-step deployment workflow. This documents the process so anyone on your team can deploy.

Type this below your vercelConfig:
\`\`\`
function getDeploymentChecklist() {
  const steps = [
    "1. Push code to GitHub repository",
    "2. Connect repo to Vercel (vercel.com/new)",
    "3. Configure environment variables in Vercel dashboard",
    "4. Set framework preset to Next.js",
    "5. Click Deploy and wait for build",
    "6. Verify deployment at the preview URL",
    "7. If all good, promote to production",
  ];

  return steps;
}
\`\`\``,
          starterCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\nconst vercelConfig = {\n  framework: "nextjs",\n  buildCommand: "npm run build",\n  outputDirectory: ".next",\n};\n\n// Write a function that returns the deployment steps:\n`,
          expectedCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\nconst vercelConfig = {\n  framework: "nextjs",\n  buildCommand: "npm run build",\n  outputDirectory: ".next",\n};\n\nfunction getDeploymentChecklist() {\n  const steps = [\n    "1. Push code to GitHub repository",\n    "2. Connect repo to Vercel (vercel.com/new)",\n    "3. Configure environment variables in Vercel dashboard",\n    "4. Set framework preset to Next.js",\n    "5. Click Deploy and wait for build",\n    "6. Verify deployment at the preview URL",\n    "7. If all good, promote to production",\n  ];\n\n  return steps;\n}`,
          validationKeywords: ["getDeploymentChecklist", "steps", "Push", "Vercel", "Deploy", "return"],
          hint: `Create a function that builds an array of strings — each string is one step in the deployment process, from pushing code to verifying the live site.`,
          explanation: `Deployment checklists prevent mistakes. Every step matters: pushing to GitHub triggers Vercel's build pipeline, environment variables must be configured in the dashboard (not in code), and you always verify at the preview URL before promoting to production. This "push to deploy" workflow means git push is your deploy button — no manual file copying needed.`,
        },
        {
          instruction: `Finally, write a \`getEnvVarInstructions\` function that documents which environment variables need to be set in the Vercel dashboard. Remember: you do NOT upload .env files to Vercel — you set variables through their UI.

Type this below your getDeploymentChecklist function:
\`\`\`
function getEnvVarInstructions() {
  const envVars = [
    { name: "SUPABASE_URL", description: "Your Supabase project URL", required: true },
    { name: "SUPABASE_ANON_KEY", description: "Supabase anonymous key", required: true },
    { name: "NEXT_PUBLIC_APP_URL", description: "Your production URL", required: true },
    { name: "NODE_ENV", description: "Set to production", required: false },
  ];

  return envVars;
}
\`\`\``,
          starterCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\nconst vercelConfig = {\n  framework: "nextjs",\n  buildCommand: "npm run build",\n  outputDirectory: ".next",\n};\n\nfunction getDeploymentChecklist() {\n  const steps = [\n    "1. Push code to GitHub repository",\n    "2. Connect repo to Vercel (vercel.com/new)",\n    "3. Configure environment variables in Vercel dashboard",\n    "4. Set framework preset to Next.js",\n    "5. Click Deploy and wait for build",\n    "6. Verify deployment at the preview URL",\n    "7. If all good, promote to production",\n  ];\n\n  return steps;\n}\n\n// Write a function that documents the env vars needed in Vercel:\n`,
          expectedCode: `// vercel.json tells Vercel how to build and deploy your app.\n// Vercel auto-detects Next.js, but explicit config is clearer.\n\nconst vercelConfig = {\n  framework: "nextjs",\n  buildCommand: "npm run build",\n  outputDirectory: ".next",\n};\n\nfunction getDeploymentChecklist() {\n  const steps = [\n    "1. Push code to GitHub repository",\n    "2. Connect repo to Vercel (vercel.com/new)",\n    "3. Configure environment variables in Vercel dashboard",\n    "4. Set framework preset to Next.js",\n    "5. Click Deploy and wait for build",\n    "6. Verify deployment at the preview URL",\n    "7. If all good, promote to production",\n  ];\n\n  return steps;\n}\n\nfunction getEnvVarInstructions() {\n  const envVars = [\n    { name: "SUPABASE_URL", description: "Your Supabase project URL", required: true },\n    { name: "SUPABASE_ANON_KEY", description: "Supabase anonymous key", required: true },\n    { name: "NEXT_PUBLIC_APP_URL", description: "Your production URL", required: true },\n    { name: "NODE_ENV", description: "Set to production", required: false },\n  ];\n\n  return envVars;\n}`,
          validationKeywords: ["getEnvVarInstructions", "envVars", "SUPABASE_URL", "required", "description", "name"],
          hint: `Create an array of objects, each with name, description, and required fields. This documents what a developer needs to configure in Vercel's dashboard under Project Settings > Environment Variables.`,
          explanation: `Environment variables on Vercel work differently than locally. You do NOT upload .env files — instead, you set each variable in the Vercel dashboard (Project Settings > Environment Variables). Vercel injects them at build time. Documenting which variables are needed (and which are required vs optional) saves your team from debugging missing config in production. This is why professional teams maintain environment variable documentation.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain vercel.json configuration options",
          "Show the Vercel deployment flow (Git push -> build -> deploy)",
          "Describe how environment variables are set on Vercel",
        ],
        studentMustDo: [
          "Write the vercel.json configuration from scratch using the Vercel docs",
          "Actually deploy a test project to Vercel and verify it works at the preview URL",
          "Set an environment variable in the Vercel dashboard and confirm your app reads it",
        ],
        mustExplain: [
          "What happens when you push code to a GitHub repo connected to Vercel?",
          "What is the difference between a preview deployment and a production deployment?",
          "Why do environment variables need to be set separately in Vercel instead of using .env files?",
        ],
      },
    },
    {
      id: 4,
      title: "Domain Binding",
      briefing: `DNS is the internet's phone book. When you type google.com, your browser asks DNS servers: "What IP address does this name point to?" DNS translates human-readable domain names into machine-readable IP addresses.\n\nTwo key DNS record types:\n- A Record: Points a domain directly to an IP address. Example: yourdomain.com -> 76.76.21.21\n- CNAME Record: Points a domain to ANOTHER domain. Example: www.yourdomain.com -> cname.vercel-dns.com\n\nWhen you buy a domain and connect it to Vercel, you add these records at your registrar (Namecheap, GoDaddy, etc). Then anyone typing your domain reaches your Vercel-hosted app.\n\nSSL certificates encrypt traffic between the browser and your server — that is the lock icon in your browser's address bar. Without SSL, data travels in plain text that anyone on the network can read. Vercel provisions SSL automatically via Let's Encrypt.\n\nHealth check endpoints are simple API routes (like /api/health) that return a status confirming your app is running. Monitoring tools, load balancers, and uptime services ping this endpoint regularly. If it stops responding, you get alerted.\n\nExample health response: { status: "ok", timestamp: "2026-03-06T12:00:00Z", version: "1.0.0" }`,
      description:
        "Configure a custom domain. Write the logic to verify domain setup, handle both www and non-www versions, and create a health check endpoint that confirms the app is running correctly on the custom domain.",
      hint: "A health check endpoint is usually an API route at /api/health that returns { status: 'ok', timestamp: ... }. Domain verification involves checking DNS records point to the right place.",
      starterCode: `// 1. Create an API health check route handler
//    GET /api/health
//    Returns: { status, timestamp, version, environment }

// 2. Create a function domainSetupGuide(domain)
//    Returns step-by-step DNS configuration instructions

// 3. Create a function verifyDomain(domain)
//    Simulates checking if a domain is properly configured
//    Checks: DNS resolution, SSL certificate, redirect rules
`,
      solution: `// API Health Check — /api/health.ts
export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const healthData = {
    status: "ok",
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || "1.0.0",
    environment: process.env.NODE_ENV || "development",
    uptime: process.uptime(),
  };

  return res.status(200).json(healthData);
}

// Domain setup guide
function domainSetupGuide(domain) {
  const steps = [
    \`1. Go to your domain registrar (Namecheap, GoDaddy, etc.)\`,
    \`2. Add a CNAME record: www -> cname.vercel-dns.com\`,
    \`3. Add an A record: @ -> 76.76.21.21\`,
    \`4. In Vercel, go to Project Settings > Domains\`,
    \`5. Add "\${domain}" and "www.\${domain}"\`,
    \`6. Vercel will auto-provision SSL certificates\`,
    \`7. Wait for DNS propagation (up to 48 hours)\`,
    \`8. Verify at https://\${domain}/api/health\`,
  ];

  return { domain, steps };
}

// Domain verification (simulated)
async function verifyDomain(domain) {
  const checks = {
    domain,
    dns: { resolved: true, records: ["A: 76.76.21.21", "CNAME: cname.vercel-dns.com"] },
    ssl: { valid: true, issuer: "Let's Encrypt", expiresIn: "89 days" },
    redirect: { wwwToApex: true, httpToHttps: true },
    healthCheck: { reachable: true, status: "ok" },
  };

  const allPassed = checks.dns.resolved && checks.ssl.valid && checks.healthCheck.reachable;

  console.log(\`Domain Verification: \${domain}\`);
  console.log(\`  DNS: \${checks.dns.resolved ? "PASS" : "FAIL"}\`);
  console.log(\`  SSL: \${checks.ssl.valid ? "PASS" : "FAIL"}\`);
  console.log(\`  Health: \${checks.healthCheck.reachable ? "PASS" : "FAIL"}\`);
  console.log(\`  Result: \${allPassed ? "VERIFIED" : "ISSUES FOUND"}\`);

  return { ...checks, verified: allPassed };
}

module.exports = { domainSetupGuide, verifyDomain };`,
      validationKeywords: [
        "handler",
        "status",
        "timestamp",
        "domainSetupGuide",
        "verifyDomain",
        "CNAME",
        "dns",
        "ssl",
        "healthCheck",
        "domain",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `A health check endpoint is a simple API route that returns "I'm alive and working." Monitoring tools, load balancers, and uptime services ping this endpoint regularly. If it stops responding, you get alerted before users notice.

Write an API handler for GET /api/health that returns status info:
\`\`\`
function handler(req, res) {
  const healthData = {
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
  };

  return res.status(200).json(healthData);
}
\`\`\``,
          starterCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\n// Write an API handler that returns health status:\n`,
          expectedCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\nfunction handler(req, res) {\n  const healthData = {\n    status: "ok",\n    timestamp: new Date().toISOString(),\n    version: "1.0.0",\n    environment: process.env.NODE_ENV || "development",\n  };\n\n  return res.status(200).json(healthData);\n}`,
          validationKeywords: ["handler", "healthData", "status", "timestamp", "toISOString", "res.status"],
          hint: `The handler receives req and res. Create a healthData object with status, timestamp (use new Date().toISOString()), version, and environment. Return it with res.status(200).json(healthData).`,
          explanation: `Health check endpoints are standard practice in production apps. The 200 status code means "everything is fine." The timestamp proves the response is fresh (not cached). The version helps you confirm which version is deployed. Monitoring services like UptimeRobot or Vercel's built-in checks hit this endpoint every few minutes to verify your app is alive.`,
        },
        {
          instruction: `Now write a \`domainSetupGuide\` function that takes a domain name and returns step-by-step DNS configuration instructions. DNS is the internet's phone book — it translates domain names (like myapp.com) into IP addresses that computers understand.

Type this below your handler:
\`\`\`
function domainSetupGuide(domain) {
  const steps = [
    "1. Go to your domain registrar (Namecheap, GoDaddy, etc.)",
    "2. Add a CNAME record: www -> cname.vercel-dns.com",
    "3. Add an A record: @ -> 76.76.21.21",
    \`4. In Vercel, go to Project Settings > Domains\`,
    \`5. Add "\${domain}" and "www.\${domain}"\`,
    "6. Vercel will auto-provision SSL certificates",
    "7. Wait for DNS propagation (up to 48 hours)",
  ];

  return { domain, steps };
}
\`\`\``,
          starterCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\nfunction handler(req, res) {\n  const healthData = {\n    status: "ok",\n    timestamp: new Date().toISOString(),\n    version: "1.0.0",\n    environment: process.env.NODE_ENV || "development",\n  };\n\n  return res.status(200).json(healthData);\n}\n\n// Write a function that returns DNS setup steps for a domain:\n`,
          expectedCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\nfunction handler(req, res) {\n  const healthData = {\n    status: "ok",\n    timestamp: new Date().toISOString(),\n    version: "1.0.0",\n    environment: process.env.NODE_ENV || "development",\n  };\n\n  return res.status(200).json(healthData);\n}\n\nfunction domainSetupGuide(domain) {\n  const steps = [\n    "1. Go to your domain registrar (Namecheap, GoDaddy, etc.)",\n    "2. Add a CNAME record: www -> cname.vercel-dns.com",\n    "3. Add an A record: @ -> 76.76.21.21",\n    \`4. In Vercel, go to Project Settings > Domains\`,\n    \`5. Add "\${domain}" and "www.\${domain}"\`,\n    "6. Vercel will auto-provision SSL certificates",\n    "7. Wait for DNS propagation (up to 48 hours)",\n  ];\n\n  return { domain, steps };\n}`,
          validationKeywords: ["domainSetupGuide", "domain", "steps", "CNAME", "A record", "SSL"],
          hint: `The function takes a domain string and returns an object with the domain and an array of setup steps. Use template literals for steps that include the domain name.`,
          explanation: `Two DNS record types matter here: A records point a domain directly to an IP address (the @ symbol means "the root domain"). CNAME records point one domain to another domain (www to Vercel's DNS). When you add your domain in Vercel's dashboard, it automatically provisions SSL certificates through Let's Encrypt — that is the padlock icon in your browser. DNS propagation can take up to 48 hours because DNS servers around the world need to update their caches.`,
        },
        {
          instruction: `Finally, write an async \`verifyDomain\` function that simulates checking whether a domain is properly configured. It should verify DNS resolution, SSL certificate status, and health check reachability.

Type this below your domainSetupGuide function:
\`\`\`
async function verifyDomain(domain) {
  const checks = {
    domain,
    dns: { resolved: true, records: ["A: 76.76.21.21", "CNAME: cname.vercel-dns.com"] },
    ssl: { valid: true, issuer: "Let's Encrypt" },
    healthCheck: { reachable: true, status: "ok" },
  };

  const verified = checks.dns.resolved && checks.ssl.valid && checks.healthCheck.reachable;

  return { ...checks, verified };
}
\`\`\``,
          starterCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\nfunction handler(req, res) {\n  const healthData = {\n    status: "ok",\n    timestamp: new Date().toISOString(),\n    version: "1.0.0",\n    environment: process.env.NODE_ENV || "development",\n  };\n\n  return res.status(200).json(healthData);\n}\n\nfunction domainSetupGuide(domain) {\n  const steps = [\n    "1. Go to your domain registrar (Namecheap, GoDaddy, etc.)",\n    "2. Add a CNAME record: www -> cname.vercel-dns.com",\n    "3. Add an A record: @ -> 76.76.21.21",\n    \`4. In Vercel, go to Project Settings > Domains\`,\n    \`5. Add "\${domain}" and "www.\${domain}"\`,\n    "6. Vercel will auto-provision SSL certificates",\n    "7. Wait for DNS propagation (up to 48 hours)",\n  ];\n\n  return { domain, steps };\n}\n\n// Write an async function that verifies a domain is properly configured:\n`,
          expectedCode: `// A health check endpoint tells monitoring tools your app is running.\n// It lives at /api/health and returns a simple status object.\n\nfunction handler(req, res) {\n  const healthData = {\n    status: "ok",\n    timestamp: new Date().toISOString(),\n    version: "1.0.0",\n    environment: process.env.NODE_ENV || "development",\n  };\n\n  return res.status(200).json(healthData);\n}\n\nfunction domainSetupGuide(domain) {\n  const steps = [\n    "1. Go to your domain registrar (Namecheap, GoDaddy, etc.)",\n    "2. Add a CNAME record: www -> cname.vercel-dns.com",\n    "3. Add an A record: @ -> 76.76.21.21",\n    \`4. In Vercel, go to Project Settings > Domains\`,\n    \`5. Add "\${domain}" and "www.\${domain}"\`,\n    "6. Vercel will auto-provision SSL certificates",\n    "7. Wait for DNS propagation (up to 48 hours)",\n  ];\n\n  return { domain, steps };\n}\n\nasync function verifyDomain(domain) {\n  const checks = {\n    domain,\n    dns: { resolved: true, records: ["A: 76.76.21.21", "CNAME: cname.vercel-dns.com"] },\n    ssl: { valid: true, issuer: "Let's Encrypt" },\n    healthCheck: { reachable: true, status: "ok" },\n  };\n\n  const verified = checks.dns.resolved && checks.ssl.valid && checks.healthCheck.reachable;\n\n  return { ...checks, verified };\n}`,
          validationKeywords: ["verifyDomain", "async", "checks", "dns", "ssl", "healthCheck", "verified"],
          hint: `Create a checks object with dns, ssl, and healthCheck sub-objects. Use && to combine all three boolean results into a single "verified" value. The spread operator ...checks copies all properties into the return value.`,
          explanation: `Domain verification checks three things: DNS is resolving (your domain points to the right server), SSL is valid (traffic is encrypted), and the health check responds (your app is actually running). In a real app, you would use DNS lookup libraries and HTTPS requests instead of hardcoded values. The && operator means ALL three must be true for verified to be true — if any single check fails, the whole verification fails. This is exactly how deployment pipelines work in production.`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain DNS concepts (A records, CNAME, propagation)",
          "Show how to write a health check API endpoint",
          "Describe SSL certificates and how Vercel provisions them",
        ],
        studentMustDo: [
          "Write the health check endpoint from scratch and test it with curl or a browser",
          "Research how to check DNS propagation for a domain (whatsmydns.net)",
          "Add a version number or git commit hash to your health check response",
        ],
        mustExplain: [
          "What is a DNS record and what do A and CNAME records do?",
          "Why does a health check endpoint exist — who or what uses it?",
          "What is an SSL certificate and why does every production site need one?",
        ],
      },
    },
    {
      id: 5,
      title: "Watchtower Protocol",
      briefing: `In production, you need to know when things break — users will not always tell you. Monitoring and logging are how professional teams keep their apps healthy.\n\nStructured logging means outputting logs as JSON instead of plain text. Compare:\n  Plain:  "User 42 logged in"\n  JSON:   { "level": "info", "event": "login", "userId": 42, "timestamp": "..." }\nMachines can parse JSON logs, filter them, search them, and alert on patterns. Plain text is for humans staring at a terminal.\n\nLog levels tell you the severity:\n- info: Normal events — user signed up, page loaded, payment processed\n- warn: Concerning but not broken — API slow, disk 80% full, deprecated function used\n- error: Something failed — database connection lost, payment rejected, unhandled exception\n\nError tracking services like Sentry automatically catch unhandled errors in production, capture the stack trace (which line of code failed), and notify your team. You install their SDK and errors flow to a dashboard instead of disappearing silently.\n\nPerformance monitoring measures how long operations take. If your database query takes 3 seconds instead of 50ms, you want to know. Tools like performance.now() let you time any operation and log slow spots before users complain.`,
      description:
        "Set up basic monitoring and logging. Create a logger utility with different log levels (info, warn, error). Build a simple error tracking function that would report errors to a service. Add performance monitoring basics.",
      hint: "Create a logger object with methods for each level. In production, you'd send errors to services like Sentry. Use console.time/timeEnd for basic performance monitoring. Structure logs as JSON for better parsing.",
      starterCode: `// 1. Create a Logger class with methods:
//    - info(message, data?)
//    - warn(message, data?)
//    - error(message, error?)
//    Each should include timestamp, level, and structured data

// 2. Create a function trackError(error, context)
//    - Logs the error with context
//    - In production, would send to error tracking service
//    - Includes: error message, stack trace, user context, URL

// 3. Create a function measurePerformance(label, fn)
//    - Measures how long an async function takes to execute
//    - Logs the duration
//    - Returns the function's result
`,
      solution: `class Logger {
  constructor(prefix = "APP") {
    this.prefix = prefix;
  }

  _format(level, message, data) {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      prefix: this.prefix,
      message,
      ...(data && { data }),
    };
    return JSON.stringify(entry);
  }

  info(message, data) {
    console.log(this._format("INFO", message, data));
  }

  warn(message, data) {
    console.warn(this._format("WARN", message, data));
  }

  error(message, error) {
    const errorData = error ? {
      message: error.message,
      stack: error.stack,
      name: error.name,
    } : undefined;
    console.error(this._format("ERROR", message, errorData));
  }
}

const logger = new Logger("DevQuest");

function trackError(error, context = {}) {
  const errorReport = {
    message: error.message,
    stack: error.stack,
    context: {
      url: typeof window !== "undefined" ? window.location.href : "server",
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "server",
      timestamp: new Date().toISOString(),
      ...context,
    },
  };

  logger.error("Tracked error", error);

  // In production, send to error tracking service:
  // await fetch('https://sentry.io/api/...', {
  //   method: 'POST',
  //   body: JSON.stringify(errorReport)
  // });

  return errorReport;
}

async function measurePerformance(label, fn) {
  const start = performance.now();

  try {
    const result = await fn();
    const duration = performance.now() - start;

    logger.info(\`Performance: \${label}\`, {
      duration: \`\${duration.toFixed(2)}ms\`,
      status: "success",
    });

    return result;
  } catch (error) {
    const duration = performance.now() - start;

    logger.error(\`Performance: \${label} failed\`, error);
    logger.info(\`Performance: \${label}\`, {
      duration: \`\${duration.toFixed(2)}ms\`,
      status: "error",
    });

    throw error;
  }
}

// Usage example:
// const data = await measurePerformance("fetchUsers", () => api.getAll("users"));

module.exports = { Logger, logger, trackError, measurePerformance };`,
      validationKeywords: [
        "Logger",
        "info",
        "warn",
        "error",
        "trackError",
        "measurePerformance",
        "timestamp",
        "performance.now",
        "stack",
        "JSON.stringify",
        "async",
        "await",
      ],
      xp: 100,
      tutorial: [
        {
          instruction: `Structured logging means outputting logs as JSON instead of plain text. This lets machines parse, filter, and search your logs. A Logger class gives you methods for different severity levels: info (normal events), warn (concerning but not broken), and error (something failed).

Create a Logger class with info, warn, and error methods:
\`\`\`
class Logger {
  constructor(prefix = "APP") {
    this.prefix = prefix;
  }

  _format(level, message, data) {
    return JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      prefix: this.prefix,
      message,
      ...(data && { data }),
    });
  }

  info(message, data) {
    console.log(this._format("INFO", message, data));
  }

  warn(message, data) {
    console.warn(this._format("WARN", message, data));
  }

  error(message, error) {
    const errorData = error ? { message: error.message, stack: error.stack } : undefined;
    console.error(this._format("ERROR", message, errorData));
  }
}
\`\`\``,
          starterCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\n// Create a Logger class with info, warn, and error methods:\n`,
          expectedCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\nclass Logger {\n  constructor(prefix = "APP") {\n    this.prefix = prefix;\n  }\n\n  _format(level, message, data) {\n    return JSON.stringify({\n      timestamp: new Date().toISOString(),\n      level,\n      prefix: this.prefix,\n      message,\n      ...(data && { data }),\n    });\n  }\n\n  info(message, data) {\n    console.log(this._format("INFO", message, data));\n  }\n\n  warn(message, data) {\n    console.warn(this._format("WARN", message, data));\n  }\n\n  error(message, error) {\n    const errorData = error ? { message: error.message, stack: error.stack } : undefined;\n    console.error(this._format("ERROR", message, errorData));\n  }\n}`,
          validationKeywords: ["class", "Logger", "constructor", "info", "warn", "error", "JSON.stringify", "timestamp"],
          hint: `A class groups related methods together. The constructor sets up initial state (prefix). The _format helper creates the JSON structure. Each log method (info, warn, error) calls _format and outputs to the appropriate console method.`,
          explanation: `Your Logger class outputs structured JSON logs with timestamps, levels, and data. The _format method is a private helper (the _ prefix is a convention meaning "internal use only"). The spread syntax ...(data && { data }) only includes the data field if data was provided — a clean way to handle optional parameters. Each log level uses the matching console method: console.log for info, console.warn for warnings, console.error for errors.`,
        },
        {
          instruction: `Now write a \`trackError\` function that captures error details and context for debugging. In production, this would send the error to a service like Sentry. For now, it logs the error and returns a report object.

Type this below your Logger class:
\`\`\`
const logger = new Logger("DevQuest");

function trackError(error, context = {}) {
  const errorReport = {
    message: error.message,
    stack: error.stack,
    context: {
      timestamp: new Date().toISOString(),
      ...context,
    },
  };

  logger.error("Tracked error", error);

  // In production: send to Sentry or similar service
  return errorReport;
}
\`\`\``,
          starterCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\nclass Logger {\n  constructor(prefix = "APP") {\n    this.prefix = prefix;\n  }\n\n  _format(level, message, data) {\n    return JSON.stringify({\n      timestamp: new Date().toISOString(),\n      level,\n      prefix: this.prefix,\n      message,\n      ...(data && { data }),\n    });\n  }\n\n  info(message, data) {\n    console.log(this._format("INFO", message, data));\n  }\n\n  warn(message, data) {\n    console.warn(this._format("WARN", message, data));\n  }\n\n  error(message, error) {\n    const errorData = error ? { message: error.message, stack: error.stack } : undefined;\n    console.error(this._format("ERROR", message, errorData));\n  }\n}\n\n// Create a logger instance and a trackError function:\n`,
          expectedCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\nclass Logger {\n  constructor(prefix = "APP") {\n    this.prefix = prefix;\n  }\n\n  _format(level, message, data) {\n    return JSON.stringify({\n      timestamp: new Date().toISOString(),\n      level,\n      prefix: this.prefix,\n      message,\n      ...(data && { data }),\n    });\n  }\n\n  info(message, data) {\n    console.log(this._format("INFO", message, data));\n  }\n\n  warn(message, data) {\n    console.warn(this._format("WARN", message, data));\n  }\n\n  error(message, error) {\n    const errorData = error ? { message: error.message, stack: error.stack } : undefined;\n    console.error(this._format("ERROR", message, errorData));\n  }\n}\n\nconst logger = new Logger("DevQuest");\n\nfunction trackError(error, context = {}) {\n  const errorReport = {\n    message: error.message,\n    stack: error.stack,\n    context: {\n      timestamp: new Date().toISOString(),\n      ...context,\n    },\n  };\n\n  logger.error("Tracked error", error);\n\n  return errorReport;\n}`,
          validationKeywords: ["trackError", "errorReport", "message", "stack", "context", "logger.error"],
          hint: `Create a logger instance with new Logger("DevQuest"). The trackError function takes an error object and optional context. Build an errorReport with the error's message, stack trace, and context. Use the logger to record it.`,
          explanation: `Error tracking captures everything you need to debug a problem: the error message (what went wrong), the stack trace (which line of code failed and the call chain that led there), and context (what the user was doing, what URL they were on). The context = {} default parameter means you can call trackError(err) without context or trackError(err, { userId: 42 }) with extra info. In production, you would send this report to Sentry or a similar service instead of just logging it.`,
        },
        {
          instruction: `Finally, write an async \`measurePerformance\` function that times how long an operation takes. This is how you catch slow database queries or API calls before users complain.

Type this below your trackError function:
\`\`\`
async function measurePerformance(label, fn) {
  const start = performance.now();

  try {
    const result = await fn();
    const duration = performance.now() - start;

    logger.info(\`Performance: \${label}\`, {
      duration: \`\${duration.toFixed(2)}ms\`,
      status: "success",
    });

    return result;
  } catch (error) {
    const duration = performance.now() - start;
    logger.error(\`Performance: \${label} failed\`, error);

    throw error;
  }
}
\`\`\``,
          starterCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\nclass Logger {\n  constructor(prefix = "APP") {\n    this.prefix = prefix;\n  }\n\n  _format(level, message, data) {\n    return JSON.stringify({\n      timestamp: new Date().toISOString(),\n      level,\n      prefix: this.prefix,\n      message,\n      ...(data && { data }),\n    });\n  }\n\n  info(message, data) {\n    console.log(this._format("INFO", message, data));\n  }\n\n  warn(message, data) {\n    console.warn(this._format("WARN", message, data));\n  }\n\n  error(message, error) {\n    const errorData = error ? { message: error.message, stack: error.stack } : undefined;\n    console.error(this._format("ERROR", message, errorData));\n  }\n}\n\nconst logger = new Logger("DevQuest");\n\nfunction trackError(error, context = {}) {\n  const errorReport = {\n    message: error.message,\n    stack: error.stack,\n    context: {\n      timestamp: new Date().toISOString(),\n      ...context,\n    },\n  };\n\n  logger.error("Tracked error", error);\n\n  return errorReport;\n}\n\n// Write an async function that measures how long an operation takes:\n`,
          expectedCode: `// Structured logging outputs JSON instead of plain text.\n// Log levels: info (normal), warn (concerning), error (broken).\n\nclass Logger {\n  constructor(prefix = "APP") {\n    this.prefix = prefix;\n  }\n\n  _format(level, message, data) {\n    return JSON.stringify({\n      timestamp: new Date().toISOString(),\n      level,\n      prefix: this.prefix,\n      message,\n      ...(data && { data }),\n    });\n  }\n\n  info(message, data) {\n    console.log(this._format("INFO", message, data));\n  }\n\n  warn(message, data) {\n    console.warn(this._format("WARN", message, data));\n  }\n\n  error(message, error) {\n    const errorData = error ? { message: error.message, stack: error.stack } : undefined;\n    console.error(this._format("ERROR", message, errorData));\n  }\n}\n\nconst logger = new Logger("DevQuest");\n\nfunction trackError(error, context = {}) {\n  const errorReport = {\n    message: error.message,\n    stack: error.stack,\n    context: {\n      timestamp: new Date().toISOString(),\n      ...context,\n    },\n  };\n\n  logger.error("Tracked error", error);\n\n  return errorReport;\n}\n\nasync function measurePerformance(label, fn) {\n  const start = performance.now();\n\n  try {\n    const result = await fn();\n    const duration = performance.now() - start;\n\n    logger.info(\`Performance: \${label}\`, {\n      duration: \`\${duration.toFixed(2)}ms\`,\n      status: "success",\n    });\n\n    return result;\n  } catch (error) {\n    const duration = performance.now() - start;\n    logger.error(\`Performance: \${label} failed\`, error);\n\n    throw error;\n  }\n}`,
          validationKeywords: ["measurePerformance", "async", "performance.now", "await", "duration", "try", "catch"],
          hint: `Record performance.now() before and after the function runs. Subtract to get the duration. Use try/catch so you can measure duration even if the function throws an error. The "await fn()" runs the async function you are measuring.`,
          explanation: `This function wraps any async operation and automatically times it. performance.now() gives you a high-precision timestamp in milliseconds. By recording it before and after, you get the exact duration. The try/catch ensures you measure time even when things fail — knowing a failed operation took 30 seconds is just as useful as knowing a successful one took 50ms. The "throw error" in the catch block re-throws the error so the caller can still handle it. You would use this like: await measurePerformance("fetchUsers", () => api.getUsers()).`,
        },
      ],
      ownershipTraining: {
        claudeHelps: [
          "Explain structured logging and log levels (info, warn, error)",
          "Show the Logger class pattern with different output methods",
          "Describe error tracking services like Sentry and how they work",
        ],
        studentMustDo: [
          "Write the Logger class from scratch with at least 3 log levels",
          "Add the error tracking function and test it by throwing an intentional error",
          "Use measurePerformance to time a real async operation and log the duration",
        ],
        mustExplain: [
          "Why use structured JSON logs instead of plain console.log?",
          "What is a stack trace and how does it help debug errors?",
          "Why is performance monitoring important in production applications?",
        ],
      },
    },
  ],
  bossChallenge: {
    title: "The Grand Launch",
    briefing: `This is where everything comes together. Deploying a real application to production is not one skill — it is a checklist of skills working in concert.\n\nEnvironment variables protect your secrets. Build scripts compile and optimize your code. Vercel hosts it on a global CDN. A custom domain gives it a professional name. Monitoring keeps watch after you walk away.\n\nThe professional deploy checklist pattern:\n1. Validate config — Are all env vars set? Is the build config correct?\n2. Build — Run the production build. Fix any TypeScript or lint errors.\n3. Deploy — Push to Git, let Vercel handle the rest.\n4. Verify — Check the preview URL. Hit the health endpoint. Test critical flows.\n5. Monitor — Watch logs for errors. Check performance. Set up alerts.\n\nThis is how professional teams ship code. Not by copying files to a server, not by editing code in production, but through automated pipelines that catch problems before users see them.\n\nEvery step you have learned in this level — env vars, builds, Vercel, domains, monitoring — is a link in this chain. If any link breaks, the deploy fails safely instead of shipping broken code.\n\nYou are not just writing code anymore. You are shipping software.`,
    description:
      "Ship it! Configure environment variables, set up build scripts, create a Vercel config, add a health check endpoint, and implement logging — everything needed to deploy a real application to production.",
    starterCode: `// === THE GRAND LAUNCH ===
// Deploy a complete mini-app to production!

// 1. Create config/env.ts
//    - Read and validate all environment variables
//    - Export a typed config object

// 2. Create lib/logger.ts
//    - Logger with info, warn, error methods
//    - Structured JSON output

// 3. Create api/health endpoint
//    - Return app status, version, environment, timestamp

// 4. Create lib/supabase.ts
//    - Initialize Supabase client using config
//    - Export the client instance

// 5. Create vercel.json
//    - Build settings, redirects, security headers

// 6. Create a deploy script / checklist
//    - Validates everything is ready
//    - Lists all steps to deploy

// 7. Add error tracking wrapper
//    - Catches unhandled errors
//    - Logs them with context
`,
    solution: `// === config/env.ts ===
const config = {
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  appName: process.env.APP_NAME || "Dev Quest",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
};

function validateConfig(cfg) {
  const required = ["supabaseUrl", "supabaseAnonKey"];
  const missing = required.filter(key => !cfg[key]);
  if (missing.length > 0) {
    throw new Error(\`Missing env vars: \${missing.join(", ")}\`);
  }
  return cfg;
}

const validatedConfig = validateConfig(config);
export default validatedConfig;

// === lib/logger.ts ===
class Logger {
  constructor(prefix) {
    this.prefix = prefix;
  }

  _log(level, message, data) {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      prefix: this.prefix,
      message,
      ...(data && { data }),
    };
    const method = level === "ERROR" ? console.error : level === "WARN" ? console.warn : console.log;
    method(JSON.stringify(entry));
  }

  info(message, data) { this._log("INFO", message, data); }
  warn(message, data) { this._log("WARN", message, data); }
  error(message, err) {
    this._log("ERROR", message, err ? { message: err.message, stack: err.stack } : undefined);
  }
}

export const logger = new Logger("DevQuest");

// === api/health.ts ===
export function healthHandler(req, res) {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    uptime: process.uptime(),
  });
}

// === lib/supabase.ts ===
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  validatedConfig.supabaseUrl,
  validatedConfig.supabaseAnonKey
);

export default supabase;

// === vercel.json ===
const vercelConfig = {
  framework: "nextjs",
  buildCommand: "npm run build",
  redirects: [
    {
      source: "/:path*",
      has: [{ type: "host", value: "www.devquest.app" }],
      destination: "https://devquest.app/:path*",
      permanent: true,
    },
  ],
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-XSS-Protection", value: "1; mode=block" },
      ],
    },
  ],
};

// === Deploy checklist ===
function runDeployChecklist() {
  const checks = [];

  checks.push({ name: "Env vars set", passed: !!process.env.SUPABASE_URL && !!process.env.SUPABASE_ANON_KEY });
  checks.push({ name: "Build succeeds", passed: true });
  checks.push({ name: "Health endpoint works", passed: true });
  checks.push({ name: "Git repo connected", passed: true });

  logger.info("Deploy Checklist", { checks });

  const ready = checks.every(c => c.passed);
  logger.info(\`Deployment \${ready ? "READY" : "NOT READY"}\`);

  return { checks, ready };
}

// === Error tracking ===
function setupErrorTracking() {
  if (typeof window !== "undefined") {
    window.addEventListener("unhandledrejection", (event) => {
      logger.error("Unhandled Promise Rejection", event.reason);
    });

    window.addEventListener("error", (event) => {
      logger.error("Unhandled Error", event.error);
    });
  }

  process.on && process.on("uncaughtException", (error) => {
    logger.error("Uncaught Exception", error);
    process.exit(1);
  });

  logger.info("Error tracking initialized");
}

setupErrorTracking();
runDeployChecklist();`,
    validationKeywords: [
      "config",
      "validateConfig",
      "process.env",
      "Logger",
      "info",
      "warn",
      "error",
      "healthHandler",
      "createClient",
      "supabase",
      "vercelConfig",
      "redirects",
      "headers",
      "runDeployChecklist",
      "setupErrorTracking",
      "unhandledrejection",
      "export",
    ],
    xp: 500,
    portfolioProject: {
      title: "Social Engineering Trainer",
      description:
        "Build a full-stack Social Engineering Trainer — a web application where users learn to identify phishing, social engineering tactics, and security threats through interactive challenges. This is the capstone project: it combines everything from all 5 levels — JavaScript, APIs, database, authentication, and deployment — into one production-ready application.",
      requirements: [
        "Full authentication system (signup, login, logout) using Supabase Auth",
        "A database with at least 2 tables: users/profiles and challenge_progress",
        "At least 5 interactive challenges (e.g., 'spot the phishing email', 'identify the fake login page')",
        "Progress tracking — users can see which challenges they've completed and their score",
        "Protected routes — only logged-in users can access challenges and their progress",
        "Environment variables for all secrets (no hardcoded keys)",
        "A health check endpoint at /api/health",
        "Error handling and loading states throughout the application",
        "Responsive design that works on mobile and desktop",
        "Deployed to Vercel with environment variables configured in the dashboard",
      ],
      deploymentInstructions:
        "This is your capstone project. Create a new repository, set up Supabase (database + auth), build the full application with any framework, configure environment variables, enable RLS on all tables, deploy to Vercel, and add the Vercel URL to your Supabase auth redirect URLs. Submit the live URL below.",
      xp: 2000,
    },
  },
};

// ============================================================
// Export
// ============================================================

export const levels: Level[] = [level1, level2, level3, level4, level5];
