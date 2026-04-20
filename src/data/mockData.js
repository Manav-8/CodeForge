export const codeChallenges = [
  {
    id: 'cr-1',
    title: 'Predict the closure output',
    type: 'Predict Output',
    level: 'Easy',
    topic: 'JavaScript',
    time: '8 min',
    code: `function build() {
  let result = []
  for (var i = 0; i < 3; i++) {
    result.push(() => i)
  }
  return result
}

console.log(build()[1]())`,
    prompt: 'What is printed and why?',
    answer: '3',
    explanation:
      '`var` is function-scoped, so all three callbacks close over the same `i`. After the loop ends, `i` is 3, so every stored function returns 3.',
  },
  {
    id: 'cr-2',
    title: 'Find the missing base case',
    type: 'Identify Bug',
    level: 'Medium',
    topic: 'Recursion',
    time: '12 min',
    code: `function power(x, n) {
  if (n === 1) return x
  return x * power(x, n - 1)
}`,
    prompt: 'Which input breaks this function?',
    answer: 'power(x, 0)',
    explanation:
      'The function only stops when `n === 1`. If `n` starts at 0, it keeps calling with -1, -2, and so on until the call stack overflows.',
  },
  {
    id: 'cr-3',
    title: 'Nested loop with moving pointer',
    type: 'Complexity Guess',
    level: 'Medium',
    topic: 'DSA',
    time: '10 min',
    code: `let j = 0
for (let i = 0; i < n; i++) {
  while (j < n && arr[j] < arr[i]) {
    j++
  }
}`,
    prompt: 'Estimate the time complexity.',
    answer: 'O(n)',
    explanation:
      'Even though there is a loop inside another loop, `j` only moves forward from 0 to n once across the whole program, so total work is linear.',
  },
  {
    id: 'cr-4',
    title: 'Promise order check',
    type: 'Predict Output',
    level: 'Hard',
    topic: 'JavaScript',
    time: '14 min',
    code: `console.log('A')
Promise.resolve().then(() => console.log('B'))
setTimeout(() => console.log('C'), 0)
console.log('D')`,
    prompt: 'Write the exact output order.',
    answer: 'A, D, B, C',
    explanation:
      'Synchronous logs run first. Promise callbacks run in the microtask queue before timer callbacks, so B appears before C.',
  },
]

export const quizTopics = {
  OS: {
    color: 'bg-orange-100 text-orange-700',
    topics: ['Process Scheduling', 'Deadlocks', 'Paging', 'File Systems'],
    questions: [
      {
        id: 'os-q1',
        question: 'Why can starvation happen in priority scheduling?',
        answer:
          'Low-priority processes may keep waiting if higher-priority processes arrive repeatedly.',
        explanation:
          'A scheduler that always prefers higher priority jobs can accidentally ignore lower priority jobs for a long time. Aging is one common fix.',
      },
      {
        id: 'os-q2',
        question: 'What does a page fault mean?',
        answer:
          'The requested memory page is not currently present in main memory.',
        explanation:
          'The OS pauses the process, loads the needed page from secondary storage, updates the page table, and then resumes execution.',
      },
    ],
  },
  DBMS: {
    color: 'bg-blue-100 text-blue-700',
    topics: ['SQL Joins', 'Normalization', 'Transactions', 'Indexing'],
    questions: [
      {
        id: 'dbms-q1',
        question: 'When does a relation reach 3NF?',
        answer:
          'It is in 2NF and has no transitive dependency of non-prime attributes on the primary key.',
        explanation:
          'In interview terms: every non-key attribute should depend on the key, the whole key, and nothing except the key.',
      },
      {
        id: 'dbms-q2',
        question: 'How does indexing improve read performance?',
        answer:
          'Indexes reduce the number of rows/pages the database must scan to find matching records.',
        explanation:
          'Most indexes trade extra storage and slower writes for faster lookups, sorting, and filtering.',
      },
    ],
  },
  CN: {
    color: 'bg-emerald-100 text-emerald-700',
    topics: ['TCP/IP', 'DNS', 'Routing', 'Congestion Control'],
    questions: [
      {
        id: 'cn-q1',
        question: 'Why is TCP reliable?',
        answer:
          'TCP uses acknowledgements, sequence numbers, retransmission, and flow control.',
        explanation:
          'These mechanisms help detect missing or out-of-order data and resend packets when needed.',
      },
      {
        id: 'cn-q2',
        question: 'What happens during DNS lookup?',
        answer:
          'A domain name is resolved into an IP address through cached records or DNS servers.',
        explanation:
          'The resolver may ask root, TLD, and authoritative servers until it finds the address for the requested domain.',
      },
    ],
  },
  OOP: {
    color: 'bg-slate-200 text-slate-800',
    topics: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'],
    questions: [
      {
        id: 'oop-q1',
        question: 'How is overloading different from overriding?',
        answer:
          'Overloading uses the same method name with different parameters; overriding changes inherited behavior in a subclass.',
        explanation:
          'Overloading is usually compile-time polymorphism. Overriding is runtime polymorphism when a subclass implementation is chosen.',
      },
      {
        id: 'oop-q2',
        question: 'Why hide internal state in a class?',
        answer:
          'It protects invariants and lets the class control how its data changes.',
        explanation:
          'Encapsulation keeps outside code from depending on internal details that may change later.',
      },
    ],
  },
}

export const generatedTopicIdeas = {
  OS: ['Semaphores', 'Thrashing', 'Banker Algorithm', 'Context Switching'],
  DBMS: ['ACID Properties', 'B+ Trees', 'ER Diagrams', 'Locking Protocols'],
  CN: ['HTTP Status Codes', 'Subnetting', 'ARP', 'Sliding Window Protocol'],
  OOP: ['SOLID Basics', 'Interfaces', 'Composition', 'Constructors'],
}

export const debugChallenges = [
  {
    id: 'db-1',
    title: 'Leaderboard mutation bug',
    level: 'Easy',
    language: 'JavaScript',
    hint: 'The original array should not be changed before rendering.',
    buggyCode: `function topThree(scores) {
  return scores.sort((a, b) => b.points - a.points).slice(0, 3)
}`,
    fix: 'Use a copied array before sorting.',
    fixedCode: `function topThree(scores) {
  return [...scores].sort((a, b) => b.points - a.points).slice(0, 3)
}`,
    explanation:
      '`sort()` mutates the original array. Copying with the spread operator keeps the caller data unchanged and avoids confusing UI updates.',
  },
  {
    id: 'db-2',
    title: 'React stale state update',
    level: 'Medium',
    language: 'React',
    hint: 'Multiple updates may read the same old value.',
    buggyCode: `function addTwo() {
  setCount(count + 1)
  setCount(count + 1)
}`,
    fix: 'Use functional state updates.',
    fixedCode: `function addTwo() {
  setCount((current) => current + 1)
  setCount((current) => current + 1)
}`,
    explanation:
      'Both original calls can read the same stale `count` value. Functional updates receive the latest state for each queued update.',
  },
  {
    id: 'db-3',
    title: 'Missing await in submit',
    level: 'Medium',
    language: 'JavaScript',
    hint: 'The UI navigates before the async work finishes.',
    buggyCode: `function saveProfile(data) {
  api.updateProfile(data)
  navigate('/profile')
}`,
    fix: 'Make the function async and await the API call.',
    fixedCode: `async function saveProfile(data) {
  await api.updateProfile(data)
  navigate('/profile')
}`,
    explanation:
      'Without `await`, navigation can happen before saving finishes, so users may see stale profile data or miss an error.',
  },
  {
    id: 'db-4',
    title: 'Python shared list default',
    level: 'Medium',
    language: 'Python',
    hint: 'Default arguments are created once, not once per function call.',
    buggyCode: `def add_task(task, tasks=[]):
    tasks.append(task)
    return tasks`,
    fix: 'Use `None` as the default and create a new list inside.',
    fixedCode: `def add_task(task, tasks=None):
    if tasks is None:
        tasks = []
    tasks.append(task)
    return tasks`,
    explanation:
      'The same default list is reused across calls, so old tasks leak into future results. `None` lets each call create its own list.',
  },
  {
    id: 'db-5',
    title: 'Java string comparison bug',
    level: 'Easy',
    language: 'Java',
    hint: 'Reference equality is not the same as text equality.',
    buggyCode: `if (role == "admin") {
    grantAccess();
}`,
    fix: 'Use `.equals()` for string content comparison.',
    fixedCode: `if ("admin".equals(role)) {
    grantAccess();
}`,
    explanation:
      '`==` compares whether both references point to the same object. `.equals()` compares the actual string contents.',
  },
  {
    id: 'db-6',
    title: 'C++ off-by-one loop',
    level: 'Easy',
    language: 'C++',
    hint: 'The final index is outside the vector.',
    buggyCode: `for (int i = 0; i <= nums.size(); i++) {
    cout << nums[i] << endl;
}`,
    fix: 'Loop while `i` is strictly less than the size.',
    fixedCode: `for (int i = 0; i < nums.size(); i++) {
    cout << nums[i] << endl;
}`,
    explanation:
      'A vector with size `n` has valid indexes from 0 to n - 1. Using `<=` tries to read index n.',
  },
  {
    id: 'db-7',
    title: 'SQL null comparison',
    level: 'Medium',
    language: 'SQL',
    hint: 'NULL needs special comparison syntax.',
    buggyCode: `SELECT *
FROM students
WHERE placed = NULL;`,
    fix: 'Use `IS NULL` instead of `= NULL`.',
    fixedCode: `SELECT *
FROM students
WHERE placed IS NULL;`,
    explanation:
      '`NULL` means unknown, so equality comparison does not work normally. SQL uses `IS NULL` and `IS NOT NULL` for null checks.',
  },
]
