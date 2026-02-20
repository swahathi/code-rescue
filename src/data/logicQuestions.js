const logicQuestions = [
  {
    id: 'l1',
    prompt: 'Fix the loop so sum includes all numbers from 1 to n.',
    lines: ['function sumToN(n) {', '  let total = 0;', '  for (let i = 1; i < n; i++) {', '    total += i;', '  }', '  return total;', '}'],
    editableLineIndex: 2,
    expectedLine: '  for (let i = 1; i <= n; i++) {',
  },
  {
    id: 'l2',
    prompt: 'Fix the condition so odd numbers are pushed.',
    lines: ['const oddOnly = [];', 'for (let i = 0; i <= 10; i++) {', '  if (i % 2 === 0) {', '    oddOnly.push(i);', '  }', '}'],
    editableLineIndex: 2,
    expectedLine: '  if (i % 2 !== 0) {',
  },
  {
    id: 'l3',
    prompt: 'Fix the return so the function reports exact match.',
    lines: ['function isMatch(userInput, answer) {', '  return userInput.toLowerCase() !== answer.toLowerCase();', '}'],
    editableLineIndex: 1,
    expectedLine: '  return userInput.toLowerCase() === answer.toLowerCase();',
  },
  {
    id: 'l4',
    prompt: 'Fix the index so the first item is returned.',
    lines: ['function firstItem(list) {', '  return list[1];', '}'],
    editableLineIndex: 1,
    expectedLine: '  return list[0];',
  },
];

export default logicQuestions;
