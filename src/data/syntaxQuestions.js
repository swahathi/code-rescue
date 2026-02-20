const syntaxQuestions = [
  {
    id: 's1',
    prompt: 'Click the line with the syntax error.',
    lines: ['function greet(name) {', '  console.log("Hello " + name)', '}', 'greet("Alex");'],
    answerIndex: 1,
  },
  {
    id: 's2',
    prompt: 'Find the line that breaks this snippet.',
    lines: [
      'const nums = [1, 2, 3];',
      'for (let i = 0; i < nums.length; i++) {',
      '  console.log(nums[i]);',
      ']',
    ],
    answerIndex: 3,
  },
  {
    id: 's3',
    prompt: 'Find the syntax bug.',
    lines: ['if (isReady) {', '  startGame();', '} else {', '  showLoader();'],
    answerIndex: 3,
  },
  {
    id: 's4',
    prompt: 'Which line has invalid syntax?',
    lines: ['const user = {', '  name: "Sam",', '  level: 3,,', '};'],
    answerIndex: 2,
  },
];

export default syntaxQuestions;
