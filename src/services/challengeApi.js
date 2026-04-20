import {
  debugChallenges,
  generatedTopicIdeas,
  quizTopics,
} from '../data/mockData'

const apiBaseUrl = import.meta.env.VITE_CODEFORGE_API_URL
const openaiApiKey = import.meta.env.VITE_OPENAI_API_KEY
const openaiModel = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini'
const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY
const geminiModel = import.meta.env.VITE_GEMINI_MODEL || 'gemini-pro'

export const practiceLanguages = ['JavaScript', 'Python', 'Java', 'C++', 'SQL']
export const hasRemoteGenerator = Boolean(apiBaseUrl || openaiApiKey || geminiApiKey)
export const generatorProvider = apiBaseUrl
  ? 'backend'
  : openaiApiKey
  ? 'OpenAI'
  : geminiApiKey
  ? 'Gemini'
  : 'local'
const debugLanguages = ['JavaScript', 'React', 'Python', 'Java', 'C++', 'SQL']

const quizFallbacks = {
  OS: [
    ['How does context switching affect CPU performance?', 'Context switching lets the CPU move between processes, but each switch has overhead.', 'The OS must save one process state and restore another. Too many switches reduce useful CPU work.'],
    ['Why can deadlocks happen?', 'Deadlocks happen when processes wait forever for resources held by each other.', 'The classic conditions are mutual exclusion, hold and wait, no preemption, and circular wait.'],
    ['What is the difference between paging and segmentation?', 'Paging splits memory into fixed-size pages, while segmentation splits it into logical variable-size sections.', 'Paging reduces external fragmentation. Segmentation is closer to program structure but can fragment memory.'],
    ['When is a scheduling algorithm considered fair?', 'It is fair when no process waits forever and CPU time is distributed reasonably.', 'Fairness depends on workload, priorities, waiting time, and whether starvation is prevented.'],
    ['What is thrashing in operating systems?', 'Thrashing happens when the system spends more time swapping pages than executing processes.', 'It usually appears when memory pressure is high and page faults become too frequent.'],
    ['What is a semaphore?', 'A semaphore is a variable that synchronizes access to a shared resource.', 'It maintains a count; processes decrement before using the resource and increment when done.'],
    ['Explain mutual exclusion.', 'Mutual exclusion ensures only one process accesses a critical section at a time.', 'Without it, concurrent updates to shared data can cause corruption or lost updates.'],
    ['What is the difference between user-mode and kernel-mode?', 'User-mode has limited privileges; kernel-mode has full system access.', 'The kernel restricts dangerous operations like hardware access to prevent user programs from breaking the system.'],
  ],
  DBMS: [
    ['Why are transactions important in DBMS?', 'Transactions group operations so they complete fully or not at all.', 'ACID properties protect data consistency when failures or concurrent updates happen.'],
    ['What problem does normalization solve?', 'Normalization reduces duplicated data and update anomalies.', 'It breaks data into related tables so facts are stored in one proper place.'],
    ['When can an index become harmful?', 'Indexes can slow writes and take extra storage.', 'Every insert, update, or delete may also update indexes, so too many indexes can hurt performance.'],
    ['What is a foreign key?', 'A foreign key links a row in one table to a primary key in another table.', 'It helps enforce referential integrity between related entities.'],
    ['Why do databases use locks?', 'Locks control concurrent access to shared data.', 'They prevent race conditions, dirty writes, and inconsistent reads depending on isolation level.'],
    ['What is ACID?', 'ACID stands for Atomicity, Consistency, Isolation, and Durability.', 'These properties ensure transactions are reliable and data integrity is maintained.'],
    ['Explain the CAP theorem.', 'CAP states a distributed system can guarantee only two of: Consistency, Availability, and Partition tolerance.', 'When a network partition happens, you choose between consistent or available systems.'],
    ['What is denormalization and when is it useful?', 'Denormalization intentionally duplicates data to improve query speed.', 'It trades storage and update complexity for faster read performance when appropriate.'],
  ],
  CN: [
    ['Why does TCP use a three-way handshake?', 'It confirms both client and server can send and receive before data transfer.', 'SYN, SYN-ACK, and ACK establish sequence numbers and connection readiness.'],
    ['How is UDP different from TCP?', 'UDP is connectionless and does not guarantee delivery, order, or retransmission.', 'It is useful for low-latency cases where occasional loss is acceptable.'],
    ['What does DNS caching improve?', 'DNS caching reduces repeated lookups and speeds up domain resolution.', 'Cached records avoid asking remote DNS servers every time until TTL expires.'],
    ['Why is subnetting useful?', 'Subnetting divides a network into smaller logical networks.', 'It improves address management, routing control, and network organization.'],
    ['What is congestion control?', 'Congestion control prevents too much traffic from overwhelming the network.', 'Protocols adjust sending rate based on packet loss, delay, or acknowledgements.'],
    ['What are the layers of the OSI model?', 'Physical, Data Link, Network, Transport, Session, Presentation, and Application.', 'Each layer adds its own header and handles different aspects of communication.'],
    ['Explain latency vs. bandwidth.', 'Latency is delay time; bandwidth is the amount of data per unit time.', 'Low latency matters for interactivity; high bandwidth matters for bulk transfers.'],
    ['What is the difference between IPv4 and IPv6?', 'IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses.', 'IPv6 was created to solve address space exhaustion and improve addressing efficiency.'],
  ],
  OOP: [
    ['Why is composition often preferred over inheritance?', 'Composition avoids tight parent-child coupling and makes behavior easier to combine.', 'Inheritance is useful, but deep hierarchies can become rigid and hard to change.'],
    ['What is polymorphism in practical terms?', 'Polymorphism lets different objects respond to the same method call in their own way.', 'It allows code to depend on behavior contracts instead of concrete classes.'],
    ['Why are interfaces useful?', 'Interfaces define what an object can do without exposing how it does it.', 'They improve flexibility, testing, and substitution between implementations.'],
    ['What is encapsulation?', 'Encapsulation hides internal state and exposes controlled operations.', 'It protects invariants and reduces accidental misuse from outside code.'],
    ['What is abstraction?', 'Abstraction focuses on essential behavior while hiding unnecessary details.', 'It helps developers work with simpler models of complex systems.'],
    ['What is a design pattern?', 'A design pattern is a reusable solution to a common design problem.', 'Patterns like Singleton, Factory, and Observer provide proven communication shortcuts between developers.'],
    ['Explain the SOLID principles.', 'SOLID is a set of five principles for clean object-oriented design.', 'Single responsibility, Open/closed, Liskov substitution, Interface segregation, and Dependency inversion.'],
    ['What is inheritance and when should it be used?', 'Inheritance allows a class to reuse code from a parent class.', 'Use it for "is-a" relationships; prefer composition for "has-a" relationships.'],
  ],
}

const codeFallbacks = [
  {
    title: 'Array splice surprise',
    type: 'Predict Output',
    level: 'Easy',
    topic: 'JavaScript',
    time: '7 min',
    code: `const items = [1, 2, 3, 4]
const removed = items.splice(1, 2)
console.log(items, removed)`,
    prompt: 'What are both arrays after splice runs?',
    answer: '[1, 4] and [2, 3]',
    explanation: '`splice` mutates the original array and returns the removed elements.',
  },
  {
    title: 'Binary search boundary bug',
    type: 'Identify Bug',
    level: 'Medium',
    topic: 'DSA',
    time: '12 min',
    code: `while (left < right) {
  const mid = Math.floor((left + right) / 2)
  if (arr[mid] === target) return mid
  if (arr[mid] < target) left = mid
  else right = mid - 1
}`,
    prompt: 'Which line can cause an infinite loop?',
    answer: 'left = mid',
    explanation: 'When `mid` equals `left`, the boundary does not move. Use `left = mid + 1`.',
  },
  {
    title: 'Two pointer scan',
    type: 'Complexity Guess',
    level: 'Easy',
    topic: 'DSA',
    time: '8 min',
    code: `let left = 0
let right = arr.length - 1
while (left < right) {
  if (arr[left] + arr[right] > target) right--
  else left++
}`,
    prompt: 'What is the time complexity?',
    answer: 'O(n)',
    explanation: 'Each pointer only moves inward, so total pointer moves are at most n.',
  },
  {
    title: 'Object reference update',
    type: 'Predict Output',
    level: 'Medium',
    topic: 'JavaScript',
    time: '9 min',
    code: `const a = { score: 10 }
const b = a
b.score += 5
console.log(a.score)`,
    prompt: 'What gets printed?',
    answer: '15',
    explanation: '`a` and `b` reference the same object, so changing `b.score` also changes `a.score`.',
  },
  {
    title: 'Recursive factorial gap',
    type: 'Identify Bug',
    level: 'Easy',
    topic: 'Recursion',
    time: '7 min',
    code: `function factorial(n) {
  if (n === 1) return 1
  return n * factorial(n - 1)
}`,
    prompt: 'Which normal input is missing from the base case?',
    answer: '0',
    explanation: '0! is 1. Without handling `n === 0`, the function recurses forever for factorial(0).',
  },
  {
    title: 'Python slicing output',
    type: 'Predict Output',
    level: 'Easy',
    topic: 'Python',
    time: '6 min',
    code: `nums = [10, 20, 30, 40]
print(nums[1:3])
print(nums[::-1])`,
    prompt: 'What do both print statements output?',
    answer: '[20, 30] and [40, 30, 20, 10]',
    explanation: 'The first slice takes indexes 1 and 2. The second slice uses a negative step to reverse the list.',
  },
  {
    title: 'Java integer division',
    type: 'Predict Output',
    level: 'Easy',
    topic: 'Java',
    time: '5 min',
    code: `int total = 7;
int count = 2;
System.out.println(total / count);`,
    prompt: 'What gets printed?',
    answer: '3',
    explanation: 'Both operands are integers, so Java performs integer division and drops the decimal part.',
  },
  {
    title: 'C++ pass by value bug',
    type: 'Identify Bug',
    level: 'Medium',
    topic: 'C++',
    time: '10 min',
    code: `void addOne(int x) {
  x++;
}

int n = 4;
addOne(n);
cout << n;`,
    prompt: 'Why does the value not change?',
    answer: '`x` is a copy of `n`.',
    explanation: 'Pass by value copies the argument. Use a reference parameter like `int& x` to modify the original.',
  },
  {
    title: 'SQL WHERE vs HAVING',
    type: 'Identify Bug',
    level: 'Medium',
    topic: 'SQL',
    time: '9 min',
    code: `SELECT department, COUNT(*)
FROM employees
WHERE COUNT(*) > 5
GROUP BY department;`,
    prompt: 'Which clause is wrong?',
    answer: '`WHERE COUNT(*) > 5`',
    explanation: 'Aggregate filters belong in `HAVING`, because `WHERE` runs before grouping.',
  },
  {
    title: 'Python nested loop complexity',
    type: 'Complexity Guess',
    level: 'Easy',
    topic: 'Python',
    time: '7 min',
    code: `for i in range(n):
    for j in range(n):
        print(i, j)`,
    prompt: 'What is the time complexity?',
    answer: 'O(n^2)',
    explanation: 'The inner loop runs n times for each of the n outer loop iterations.',
  },
  {
    title: 'Java HashMap lookup',
    type: 'Complexity Guess',
    level: 'Easy',
    topic: 'Java',
    time: '6 min',
    code: `if (marks.containsKey(rollNo)) {
  return marks.get(rollNo);
}`,
    prompt: 'What is the average lookup complexity?',
    answer: 'O(1) average case',
    explanation: 'HashMap lookups are constant time on average, though collisions can affect worst-case behavior.',
  },
]

const codeFallbackFactories = {
  JavaScript: {
    'Predict Output': [
      (seed) => {
        const values = [seed + 2, seed + 4, seed + 6]
        return {
          title: `JavaScript map mutation ${seed}`,
          code: `const nums = [${values.join(', ')}]
const doubled = nums.map((value, index) => value + index)
console.log(doubled.join('-'))`,
          prompt: 'What string is printed?',
          answer: `${values.map((value, index) => value + index).join('-')}`,
          explanation: '`map` builds a new array and the callback receives both the value and index.',
        }
      },
      (seed) => ({
        title: `JavaScript closure counter ${seed}`,
        code: `function makeCounter() {
  let count = ${seed}
  return () => ++count
}
const next = makeCounter()
console.log(next(), next())`,
        prompt: 'What two numbers are printed?',
        answer: `${seed + 1} and ${seed + 2}`,
        explanation: 'The returned function keeps access to the same `count` variable between calls.',
      }),
      (seed) => ({
        title: `JavaScript array filter ${seed}`,
        code: `const numbers = [${seed}, ${seed + 1}, ${seed + 2}, ${seed + 3}]
const evens = numbers.filter(n => n % 2 === 0)
console.log(evens.length)`,
        prompt: 'How many numbers are in the evens array?',
        answer: '2',
        explanation: 'Filter keeps only even numbers from the array.',
      }),
      (seed) => ({
        title: `JavaScript reduce sum ${seed}`,
        code: `const nums = [${seed}, ${seed + 1}, ${seed + 2}]
const sum = nums.reduce((acc, val) => acc + val, 0)
console.log(sum)`,
        prompt: 'What is the final sum?',
        answer: `${seed * 3 + 3}`,
        explanation: 'Reduce iterates through the array, accumulating values from left to right.',
      }),
      (seed) => ({
        title: `JavaScript string slice ${seed}`,
        code: `const text = "hello world"
console.log(text.slice(${seed % 5}, ${(seed % 5) + 3}))`,
        prompt: 'What substring is printed?',
        answer: `${["hel", "ell", "llo"][seed % 3]}`,
        explanation: '`slice` extracts characters from start index (inclusive) to end index (exclusive).',
      }),
      (seed) => ({
        title: `JavaScript object spread ${seed}`,
        code: `const obj1 = { a: 1, b: 2 }
const obj2 = { ...obj1, b: 3 }
console.log(obj2.b)`,
        prompt: 'What value is printed?',
        answer: '3',
        explanation: 'The spread operator copies properties, and later values override earlier ones.',
      }),
    ],
    'Identify Bug': [
      (seed) => ({
        title: `JavaScript async loop bug ${seed}`,
        code: `const ids = [${seed}, ${seed + 1}, ${seed + 2}]
const users = ids.map(async (id) => fetchUser(id))
console.log(users.length, users[0].name)`,
        prompt: 'Why can the final property read fail?',
        answer: '`users[0]` is a Promise, not the resolved user object.',
        explanation: 'Use `await Promise.all(ids.map((id) => fetchUser(id)))` before reading user fields.',
      }),
      (seed) => ({
        title: `JavaScript sort comparator bug ${seed}`,
        code: `const scores = [${seed + 10}, ${seed + 2}, ${seed + 1}]
scores.sort()
console.log(scores)`,
        prompt: 'What is wrong if numeric order is expected?',
        answer: '`sort()` compares values as strings by default.',
        explanation: 'Pass a numeric comparator: `scores.sort((a, b) => a - b)`.',
      }),
      (seed) => ({
        title: `JavaScript const reassignment ${seed}`,
        code: `const obj = { value: ${seed} }
obj = { value: ${seed + 1} }`,
        prompt: 'What error occurs?',
        answer: 'TypeError: Assignment to constant variable.',
        explanation: '`const` prevents reassignment but allows property mutations.',
      }),
      (seed) => ({
        title: `JavaScript typeof null ${seed}`,
        code: `console.log(typeof null)
console.log(null instanceof Object)`,
        prompt: 'What are the outputs?',
        answer: '"object" and false',
        explanation: '`typeof null` is "object" due to a JavaScript quirk, but null is not an instance of Object.',
      }),
    ],
    'Complexity Guess': [
      (seed) => ({
        title: `JavaScript set membership ${seed}`,
        code: `const seen = new Set(values)
for (const item of queries) {
  if (seen.has(item)) matches++
}`,
        prompt: 'What is the average time complexity in terms of values n and queries m?',
        answer: 'O(n + m)',
        explanation: 'Building the set costs O(n), then each average lookup costs O(1) across m queries.',
      }),
      (seed) => ({
        title: `JavaScript nested loop ${seed}`,
        code: `for (let i = 0; i < n; i++) {
  for (let j = 0; j < m; j++) {
    process(i, j)
  }
}`,
        prompt: 'What is the time complexity?',
        answer: 'O(n * m)',
        explanation: 'The outer loop runs n times, and for each iteration, the inner loop runs m times.',
      }),
    ],
  },
  Python: {
    'Predict Output': [
      (seed) => ({
        title: `Python default argument ${seed}`,
        code: `def add_item(value, bucket=[]):
    bucket.append(value)
    return bucket

print(add_item(${seed}))
print(add_item(${seed + 1}))`,
        prompt: 'What do the two print calls output?',
        answer: `[${seed}] and [${seed}, ${seed + 1}]`,
        explanation: 'The default list is created once and reused across function calls.',
      }),
      (seed) => ({
        title: `Python enumerate output ${seed}`,
        code: `names = ["a", "b", "c"]
for index, name in enumerate(names, start=${seed}):
    if index % 2 == 0:
        print(index, name)`,
        prompt: 'Which pairs are printed?',
        answer: seed % 2 === 0 ? `${seed} a and ${seed + 2} c` : `${seed + 1} b`,
        explanation: '`enumerate` starts counting from the provided start value.',
      }),
      (seed) => ({
        title: `Python list comprehension ${seed}`,
        code: `result = [x * 2 for x in range(1, ${seed})]
print(len(result))`,
        prompt: 'What is the length of result?',
        answer: `${Math.max(0, seed - 1)}`,
        explanation: '`range(1, n)` produces n-1 values, so the list comprehension creates n-1 elements.',
      }),
      (seed) => ({
        title: `Python string join ${seed}`,
        code: `words = ["hello", "world"]
print("-".join(words))`,
        prompt: 'What is printed?',
        answer: '"hello-world"',
        explanation: '`join` concatenates strings with the separator between them.',
      }),
      (seed) => ({
        title: `Python dict get ${seed}`,
        code: `d = {"a": 1, "b": 2}
print(d.get("c", ${seed}))`,
        prompt: 'What is printed?',
        answer: `${seed}`,
        explanation: '`dict.get()` returns the default value if the key is not found.',
      }),
    ],
    'Identify Bug': [
      (seed) => ({
        title: `Python shared rows bug ${seed}`,
        code: `grid = [[0] * 3] * 3
grid[0][${seed % 3}] = 1
print(grid)`,
        prompt: 'Why do multiple rows change?',
        answer: 'All rows reference the same inner list.',
        explanation: 'Create independent rows with `[[0] * 3 for _ in range(3)]`.',
      }),
      (seed) => ({
        title: `Python loop variable scope ${seed}`,
        code: `for i in range(3):
    pass
print(i)`,
        prompt: 'What does print(i) output?',
        answer: '2',
        explanation: 'In Python, loop variables persist after the loop and hold the last value.',
      }),
      (seed) => ({
        title: `Python mutable default ${seed}`,
        code: `def append_to(elem, to=[]):
    to.append(elem)
    return to

append_to(1)
append_to(2)
print(append_to(3))`,
        prompt: 'What is printed?',
        answer: '[1, 2, 3]',
        explanation: 'Mutable defaults are shared. The same list persists across function calls.',
      }),
    ],
    'Complexity Guess': [
      (seed) => ({
        title: `Python shrinking loop ${seed}`,
        code: `while n > 1:
    n //= 2
    steps += 1`,
        prompt: 'What is the time complexity?',
        answer: 'O(log n)',
        explanation: 'The input size is halved on every iteration.',
      }),
      (seed) => ({
        title: `Python set intersection ${seed}`,
        code: `set1 = set(range(n))
set2 = set(range(n))
result = set1 & set2`,
        prompt: 'What is the time complexity?',
        answer: 'O(n)',
        explanation: 'Set intersection must examine each element from both sets.',
      }),
    ],
  },
  Java: {
    'Predict Output': [
      (seed) => ({
        title: `Java string equality ${seed}`,
        code: `String a = new String("code");
String b = new String("code");
System.out.println(a == b);
System.out.println(a.equals(b));`,
        prompt: 'What do the two lines print?',
        answer: 'false and true',
        explanation: '`==` compares object references, while `equals` compares string content.',
      }),
      (seed) => ({
        title: `Java integer division ${seed}`,
        code: `int a = ${seed};
int b = 3;
System.out.println(a / b);`,
        prompt: 'What is printed?',
        answer: `${Math.floor(seed / 3)}`,
        explanation: 'Integer division truncates the decimal part.',
      }),
      (seed) => ({
        title: `Java array initialization ${seed}`,
        code: `int[] arr = new int[${seed % 3 + 3}];
System.out.println(arr[0]);`,
        prompt: 'What is printed?',
        answer: '0',
        explanation: 'Arrays are initialized with default values (0 for int).',
      }),
    ],
    'Identify Bug': [
      (seed) => ({
        title: `Java list removal bug ${seed}`,
        code: `for (Integer value : numbers) {
  if (value % 2 == 0) {
    numbers.remove(value);
  }
}`,
        prompt: 'What runtime issue can happen?',
        answer: 'A ConcurrentModificationException.',
        explanation: 'Use an iterator, `removeIf`, or collect values to remove after iteration.',
      }),
      (seed) => ({
        title: `Java null pointer ${seed}`,
        code: `List<String> list = null;
System.out.println(list.size());`,
        prompt: 'What exception is thrown?',
        answer: 'NullPointerException',
        explanation: 'Dereferencing a null reference always throws NullPointerException.',
      }),
    ],
    'Complexity Guess': [
      (seed) => ({
        title: `Java binary search ${seed}`,
        code: `int index = Collections.binarySearch(sortedNumbers, target);`,
        prompt: 'What is the search complexity?',
        answer: 'O(log n)',
        explanation: 'Binary search repeatedly halves the sorted search range.',
      }),
      (seed) => ({
        title: `Java HashMap scan ${seed}`,
        code: `for (Map.Entry<String, Integer> entry : map.entrySet()) {
  process(entry);
}`,
        prompt: 'What is the average time complexity?',
        answer: 'O(n)',
        explanation: 'Scanning all entries requires visiting each of the n buckets.',
      }),
    ],
  },
  'C++': {
    'Predict Output': [
      (seed) => ({
        title: `C++ preincrement output ${seed}`,
        code: `int x = ${seed};
cout << ++x << " " << x++;`,
        prompt: 'What values are printed?',
        answer: `${seed + 1} ${seed + 1}`,
        explanation: 'Preincrement changes before use; postincrement changes after its current value is used.',
      }),
      (seed) => ({
        title: `C++ pointer arithmetic ${seed}`,
        code: `int arr[] = {${seed}, ${seed + 1}, ${seed + 2}};
int* ptr = arr;
cout << *(ptr + 1);`,
        prompt: 'What is printed?',
        answer: `${seed + 1}`,
        explanation: '`ptr + 1` skips one element and dereferences the second element.',
      }),
    ],
    'Identify Bug': [
      (seed) => ({
        title: `C++ dangling reference ${seed}`,
        code: `int& pick() {
  int value = ${seed};
  return value;
}`,
        prompt: 'What is the bug?',
        answer: 'The function returns a reference to a local variable.',
        explanation: 'The local variable is destroyed when the function exits, leaving a dangling reference.',
      }),
      (seed) => ({
        title: `C++ vector size after erase ${seed}`,
        code: `vector<int> v = {1, 2, 3};
v.erase(v.begin() + 1);
cout << v.size();`,
        prompt: 'What is printed?',
        answer: '2',
        explanation: 'Erasing one element reduces the size by 1.',
      }),
    ],
    'Complexity Guess': [
      (seed) => ({
        title: `C++ unordered map scan ${seed}`,
        code: `unordered_map<int, int> freq;
for (int x : nums) {
  freq[x]++;
}`,
        prompt: 'What is the average time complexity?',
        answer: 'O(n)',
        explanation: 'Each average unordered_map update is O(1), repeated once per element.',
      }),
    ],
  },
  SQL: {
    'Predict Output': [
      (seed) => ({
        title: `SQL count nulls ${seed}`,
        code: `SELECT COUNT(*), COUNT(manager_id)
FROM employees;`,
        prompt: 'How do the two counts differ?',
        answer: '`COUNT(*)` counts rows; `COUNT(manager_id)` counts only non-null manager_id values.',
        explanation: 'Column counts ignore NULL values, while `COUNT(*)` does not.',
      }),
      (seed) => ({
        title: `SQL distinct count ${seed}`,
        code: `SELECT COUNT(DISTINCT category)
FROM products;`,
        prompt: 'What does this query return?',
        answer: 'The number of unique product categories.',
        explanation: '`COUNT(DISTINCT column)` counts unique non-null values.',
      }),
    ],
    'Identify Bug': [
      (seed) => ({
        title: `SQL null comparison bug ${seed}`,
        code: `SELECT *
FROM orders
WHERE shipped_at = NULL;`,
        prompt: 'Which comparison is wrong?',
        answer: '`shipped_at = NULL`',
        explanation: 'Use `IS NULL`; equality comparisons with NULL do not evaluate to true.',
      }),
      (seed) => ({
        title: `SQL group by without aggregate ${seed}`,
        code: `SELECT user_id, email
FROM users
GROUP BY user_id;`,
        prompt: 'What is wrong with this query?',
        answer: '`email` must either be in GROUP BY or wrapped in an aggregate function.',
        explanation: 'Non-grouped columns in SELECT must use aggregates like MAX, MIN, or be grouped.',
      }),
    ],
    'Complexity Guess': [
      (seed) => ({
        title: `SQL indexed lookup ${seed}`,
        code: `SELECT *
FROM users
WHERE email = 'user${seed}@example.com';`,
        prompt: 'With a suitable index on email, what is the typical lookup complexity?',
        answer: 'O(log n) for a B-tree index',
        explanation: 'Most relational indexes use tree structures that narrow the search logarithmically.',
      }),
    ],
  },
}

const debugFallbacks = [
  ...debugChallenges,
  {
    title: 'Python loop variable leak',
    level: 'Easy',
    language: 'Python',
    hint: 'The total is reset inside the loop.',
    buggyCode: `def total(nums):
    for n in nums:
        result = 0
        result += n
    return result`,
    fix: 'Initialize `result` before the loop.',
    fixedCode: `def total(nums):
    result = 0
    for n in nums:
        result += n
    return result`,
    explanation: 'Resetting `result` on every iteration keeps only the last value instead of the running total.',
  },
  {
    title: 'React missing dependency',
    level: 'Medium',
    language: 'React',
    hint: 'The effect reads a value that is not listed as a dependency.',
    buggyCode: `useEffect(() => {
  fetchUser(userId)
}, [])`,
    fix: 'Add `userId` to the dependency array.',
    fixedCode: `useEffect(() => {
  fetchUser(userId)
}, [userId])`,
    explanation: 'If `userId` changes, the original effect does not rerun, so the UI can show stale data.',
  },
  {
    title: 'SQL duplicate rows after join',
    level: 'Medium',
    language: 'SQL',
    hint: 'The join condition is too broad or missing part of the relationship.',
    buggyCode: `SELECT s.name, m.marks
FROM students s
JOIN marks m ON s.class_id = m.class_id;`,
    fix: 'Join on the student identifier when marks belong to students.',
    fixedCode: `SELECT s.name, m.marks
FROM students s
JOIN marks m ON s.id = m.student_id;`,
    explanation: 'Joining by class pairs every student with many marks from the same class. Use the real row relationship.',
  },
]

const debugFallbackFactories = {
  JavaScript: {
    Easy: [
      (seed) => ({
        title: `JavaScript array copy bug ${seed}`,
        hint: 'The original list changes before the caller expects it to.',
        buggyCode: `function removeFirst${seed}(items) {
  items.shift()
  return items
}`,
        fix: 'Copy the array before removing from it.',
        fixedCode: `function removeFirst${seed}(items) {
  return items.slice(1)
}`,
        explanation: '`shift()` mutates the input array. Returning `slice(1)` keeps the caller data unchanged.',
      }),
      (seed) => ({
        title: `JavaScript falsy score bug ${seed}`,
        hint: 'A valid zero value is treated like missing data.',
        buggyCode: `function label${seed}(score) {
  return score || "Not attempted"
}`,
        fix: 'Use nullish coalescing when only null or undefined should fall back.',
        fixedCode: `function label${seed}(score) {
  return score ?? "Not attempted"
}`,
        explanation: '`0` is falsy, so `||` replaces it. `??` preserves valid zero scores.',
      }),
      (seed) => ({
        title: `JavaScript object mutation bug ${seed}`,
        hint: 'The function modifies the input object.',
        buggyCode: `function addTag${seed}(user, tag) {
  user.tags.push(tag)
  return user
}`,
        fix: 'Return a new object with the updated tags.',
        fixedCode: `function addTag${seed}(user, tag) {
  return { ...user, tags: [...user.tags, tag] }
}`,
        explanation: 'Mutating the input surprises callers. Spreading creates a new object safely.',
      }),
      (seed) => ({
        title: `JavaScript string mutation bug ${seed}`,
        hint: 'Strings are immutable but the code tries to modify them.',
        buggyCode: `function capitalize${seed}(text) {
  text[0] = text[0].toUpperCase()
  return text
}`,
        fix: 'Use string methods to create a new string.',
        fixedCode: `function capitalize${seed}(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}`,
        explanation: 'String indexing assignment is ignored in strict mode. Use string methods instead.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `JavaScript promise chain bug ${seed}`,
        hint: 'The inner async work is not returned to the outer chain.',
        buggyCode: `function loadDashboard${seed}() {
  return getUser().then((user) => {
    getStats(user.id)
  })
}`,
        fix: 'Return the nested promise.',
        fixedCode: `function loadDashboard${seed}() {
  return getUser().then((user) => {
    return getStats(user.id)
  })
}`,
        explanation: 'Without `return`, callers receive a promise that resolves before `getStats` finishes.',
      }),
      (seed) => ({
        title: `JavaScript date mutation bug ${seed}`,
        hint: 'The helper mutates the Date object it receives.',
        buggyCode: `function nextWeek${seed}(date) {
  date.setDate(date.getDate() + 7)
  return date
}`,
        fix: 'Clone the Date before changing it.',
        fixedCode: `function nextWeek${seed}(date) {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + 7)
  return copy
}`,
        explanation: '`setDate` mutates the object. Cloning avoids surprising callers that reuse the original date.',
      }),
      (seed) => ({
        title: `JavaScript array length override bug ${seed}`,
        hint: 'Changing array properties bypasses length checks.',
        buggyCode: `function isFull${seed}(queue) {
  queue[5] = "last"
  return queue.length === 5
}`,
        fix: 'Respect the intended length and check it properly.',
        fixedCode: `function isFull${seed}(queue) {
  return queue.length >= 5
}`,
        explanation: 'Setting an array index extends length automatically. Check the actual length, not a magic number.',
      }),
      (seed) => ({
        title: `JavaScript async/await try-catch bug ${seed}`,
        hint: 'The error is not caught if await happens outside the try block.',
        buggyCode: `async function process${seed}() {
  try {
    const data = fetchData()
  } catch (e) {
    console.log(e)
  }
  const result = await data
  return result
}`,
        fix: 'Await inside the try block.',
        fixedCode: `async function process${seed}() {
  try {
    const data = await fetchData()
    return data
  } catch (e) {
    console.log(e)
  }
}`,
        explanation: 'Awaiting outside try/catch means rejection is not caught.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `JavaScript race condition bug ${seed}`,
        hint: 'A slower older request can overwrite a newer result.',
        buggyCode: `let currentUserId${seed}
async function showUser${seed}(id) {
  currentUserId${seed} = id
  const user = await fetchUser(id)
  render(user)
}`,
        fix: 'Ignore stale responses before rendering.',
        fixedCode: `let currentUserId${seed}
async function showUser${seed}(id) {
  currentUserId${seed} = id
  const user = await fetchUser(id)
  if (currentUserId${seed} === id) render(user)
}`,
        explanation: 'Async responses can finish out of order. Checking the active id prevents stale UI updates.',
      }),
      (seed) => ({
        title: `JavaScript closure variable capture bug ${seed}`,
        hint: 'The closure captures the wrong variable reference.',
        buggyCode: `const handlers${seed} = []
for (var i${seed} = 0; i${seed} < 3; i${seed}++) {
  handlers${seed}.push(() => console.log(i${seed}))
}
handlers${seed}.forEach(h => h())`,
        fix: 'Use let or wrap in an IIFE to create a new scope.',
        fixedCode: `const handlers${seed} = []
for (let i${seed} = 0; i${seed} < 3; i${seed}++) {
  handlers${seed}.push(() => console.log(i${seed}))
}
handlers${seed}.forEach(h => h())`,
        explanation: '`var` is function-scoped so all closures reference the same `i${seed}`. `let` creates a new binding per iteration.',
      }),
      (seed) => ({
        title: `JavaScript callback context loss bug ${seed}`,
        hint: 'The method loses its context when passed as a callback.',
        buggyCode: `const timer${seed} = {
  seconds: 0,
  tick: function() { this.seconds++ }
}
setInterval(timer${seed}.tick, 1000)`,
        fix: 'Bind the method or use an arrow function.',
        fixedCode: `const timer${seed} = {
  seconds: 0,
  tick: function() { this.seconds++ }
}
setInterval(() => timer${seed}.tick(), 1000)`,
        explanation: '`this` is lost when the method is passed as a reference. Arrow functions preserve the outer context.',
      }),
    ],
  },
  React: {
    Easy: [
      (seed) => ({
        title: `React missing key bug ${seed}`,
        hint: 'React cannot reliably track items when the list changes.',
        buggyCode: `{todos${seed}.map((todo) => (
  <TodoItem todo={todo} />
))}`,
        fix: 'Add a stable key from the item identity.',
        fixedCode: `{todos${seed}.map((todo) => (
  <TodoItem key={todo.id} todo={todo} />
))}`,
        explanation: 'Stable keys help React preserve the right component state during inserts, deletes, and reorders.',
      }),
      (seed) => ({
        title: `React list key index bug ${seed}`,
        hint: 'Using the array index as a key can break identity when items reorder.',
        buggyCode: `{users${seed}.map((user, index) => (
  <UserCard key={index} user={user} />
))}`,
        fix: 'Use a stable id from the item instead of the loop index.',
        fixedCode: `{users${seed}.map((user) => (
  <UserCard key={user.id} user={user} />
))}`,
        explanation: 'Index keys can cause React to reuse the wrong component when elements are inserted or removed.',
      }),
      (seed) => ({
        title: `React inline function bug ${seed}`,
        hint: 'A new function is created on every render.',
        buggyCode: `<button onClick={() => setCount(count + 1)}>
  Increment
</button>`,
        fix: 'Use useCallback to memoize the handler.',
        fixedCode: `const increment${seed} = useCallback(
  () => setCount(count + 1),
  [count]
)
<button onClick={increment${seed}}>Increment</button>`,
        explanation: 'Inline functions defeat child component memoization. Use useCallback for stable references.',
      }),
      (seed) => ({
        title: `React object prop bug ${seed}`,
        hint: 'A new object is created on every render, breaking memoization.',
        buggyCode: `<Settings config={{ theme: "dark", lang: "en" }} />`,
        fix: 'Memoize the object outside render or use useMemo.',
        fixedCode: `const config${seed} = useMemo(() => ({
  theme: "dark",
  lang: "en"
}), [])
<Settings config={config${seed}} />`,
        explanation: 'New objects fail === comparison. Memoize to keep the same reference.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `React derived state bug ${seed}`,
        hint: 'State is copied from props and then becomes stale.',
        buggyCode: `function Profile${seed}({ user }) {
  const [name, setName] = useState(user.name)
  return <h2>{name}</h2>
}`,
        fix: 'Render the prop directly unless the user is editing a local draft.',
        fixedCode: `function Profile${seed}({ user }) {
  return <h2>{user.name}</h2>
}`,
        explanation: 'The initial state does not update automatically when `user` changes.',
      }),
      (seed) => ({
        title: `React effect cleanup bug ${seed}`,
        hint: 'The subscription remains active after unmount.',
        buggyCode: `useEffect${seed}(() => {
  socket.on("message", handleMessage)
}, [])`,
        fix: 'Return a cleanup function from the effect.',
        fixedCode: `useEffect${seed}(() => {
  socket.on("message", handleMessage)
  return () => socket.off("message", handleMessage)
}, [])`,
        explanation: 'Without cleanup, old listeners can keep running and duplicate future updates.',
      }),
      (seed) => ({
        title: `React stale closure bug ${seed}`,
        hint: 'The effect uses an outdated value from closure.',
        buggyCode: `const [count${seed}, setCount${seed}] = useState(0)
useEffect${seed}(() => {
  const timer = setTimeout(() => {
    setCount${seed}(count${seed} + 1)
  }, 1000)
  return () => clearTimeout(timer)
}, [])`,
        fix: 'Include all dependencies or use the updater form.',
        fixedCode: `const [count${seed}, setCount${seed}] = useState(0)
useEffect${seed}(() => {
  const timer = setTimeout(() => {
    setCount${seed}(c => c + 1)
  }, 1000)
  return () => clearTimeout(timer)
}, [])`,
        explanation: '`count${seed}` is stale without it in dependencies. The updater function always has fresh state.',
      }),
      (seed) => ({
        title: `React ref mutation bug ${seed}`,
        hint: 'Mutating refs causes silent bugs because React does not re-render.',
        buggyCode: `const inputRef${seed} = useRef(null)
function handleFocus() {
  inputRef${seed}.current.focus()
  inputRef${seed}.current.value = "cleared"
}`,
        fix: 'Use state for values that need to sync with UI.',
        fixedCode: `const [value${seed}, setValue${seed}] = useState("")
function handleClear() {
  setValue${seed}("")
}`,
        explanation: 'Mutations on refs do not trigger re-renders. Use state to update the UI.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `React memo dependency bug ${seed}`,
        hint: 'The memoized result ignores one value it reads.',
        buggyCode: `const visible${seed} = useMemo(() => {
  return items.filter((item) => item.status === status && item.name.includes(query))
}, [items, status])`,
        fix: 'Include every reactive value read by the memo callback.',
        fixedCode: `const visible${seed} = useMemo(() => {
  return items.filter((item) => item.status === status && item.name.includes(query))
}, [items, status, query])`,
        explanation: 'When `query` changes, the memo does not recompute unless it is listed as a dependency.',
      }),
      (seed) => ({
        title: `React callback dependency bug ${seed}`,
        hint: 'The callback reads stale props or state.',
        buggyCode: `const [filter${seed}, setFilter${seed}] = useState("")
const onFilter${seed} = useCallback((text) => {
  applyFilter(text + filter${seed})
}, [])`,
        fix: 'Add missing dependencies to the callback.',
        fixedCode: `const [filter${seed}, setFilter${seed}] = useState("")
const onFilter${seed} = useCallback((text) => {
  applyFilter(text + filter${seed})
}, [filter${seed}])`,
        explanation: 'Without `filter${seed}` in dependencies, the callback reads an old value.',
      }),
    ],
  },
  Python: {
    Easy: [
      (seed) => ({
        title: `Python accumulator reset bug ${seed}`,
        hint: 'The running total starts over on each loop iteration.',
        buggyCode: `def total_prices${seed}(prices):
    for price in prices:
        total = 0
        total += price
    return total`,
        fix: 'Initialize the accumulator before the loop.',
        fixedCode: `def total_prices${seed}(prices):
    total = 0
    for price in prices:
        total += price
    return total`,
        explanation: 'The original code only keeps the last price because `total` is reset inside the loop.',
      }),
      (seed) => ({
        title: `Python list append return bug ${seed}`,
        hint: 'The append method returns None, not the list.',
        buggyCode: `result${seed} = items.append(new_item)
print(result${seed}[0])`,
        fix: 'Append and then return the list separately.',
        fixedCode: `items.append(new_item)
print(items[0])`,
        explanation: '`append()` modifies in-place and returns None. Access the modified list directly.',
      }),
      (seed) => ({
        title: `Python dict key case bug ${seed}`,
        hint: 'Dictionary keys are case-sensitive.',
        buggyCode: `config${seed} = {"Debug": True}
if config${seed}["debug"]:
    print("Debugging")`,
        fix: 'Use the exact key or normalize keys to lowercase.',
        fixedCode: `config${seed} = {"debug": True}
if config${seed}["debug"]:
    print("Debugging")`,
        explanation: '"Debug" and "debug" are different keys. Use consistent casing or normalize.',
      }),
      (seed) => ({
        title: `Python string index bug ${seed}`,
        hint: 'Negative indices work differently than expected.',
        buggyCode: `word${seed} = "hello"
print(word${seed}[-1])
print(word${seed}[len(word${seed}) - 1])`,
        fix: 'Understand that both get the last character.',
        fixedCode: `word${seed} = "hello"
first = word${seed}[0]
last = word${seed}[-1]
print(first, last)`,
        explanation: 'Negative indices count from the end. `[-1]` and `[len-1]` both get the last character.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `Python iterator exhaustion bug ${seed}`,
        hint: 'The same iterator is consumed before it is reused.',
        buggyCode: `values${seed} = map(int, raw_values)
first_pass = sum(values${seed})
second_pass = max(values${seed})`,
        fix: 'Materialize the iterator if it must be read more than once.',
        fixedCode: `values${seed} = list(map(int, raw_values))
first_pass = sum(values${seed})
second_pass = max(values${seed})`,
        explanation: '`map` returns an iterator. After `sum` consumes it, `max` has no values left.',
      }),
      (seed) => ({
        title: `Python default mutable argument bug ${seed}`,
        hint: 'The default list is shared across all calls.',
        buggyCode: `def add_to_list${seed}(item, lst=${seed}=[]):
    lst.append(item)
    return lst`,
        fix: 'Use None as default and create the list inside.',
        fixedCode: `def add_to_list${seed}(item, lst${seed}=None):
    if lst${seed} is None:
        lst${seed} = []
    lst${seed}.append(item)
    return lst${seed}`,
        explanation: 'Default mutable arguments are created once at definition time, not per call.',
      }),
      (seed) => ({
        title: `Python scope collision bug ${seed}`,
        hint: 'A local assignment makes the name local for the entire function.',
        buggyCode: `total${seed} = 10
def accumulate${seed}():
    print(total${seed})
    total${seed} += 5
accumulate${seed}()`,
        fix: 'Declare global if you need to modify the global or avoid reassignment.',
        fixedCode: `total${seed} = 10
def accumulate${seed}():
    global total${seed}
    print(total${seed})
    total${seed} += 5
accumulate${seed}()`,
        explanation: 'Assignment anywhere in a function makes that name local. Use `global` to modify the outer scope.',
      }),
      (seed) => ({
        title: `Python shallow copy bug ${seed}`,
        hint: 'Shallow copy does not copy nested structures.',
        buggyCode: `original${seed} = [[1, 2], [3, 4]]
copy${seed} = original${seed}.copy()
copy${seed}[0][0] = 99
print(original${seed}[0][0])`,
        fix: 'Use deepcopy for nested structures.',
        fixedCode: `from copy import deepcopy
original${seed} = [[1, 2], [3, 4]]
copy${seed} = deepcopy(original${seed})
copy${seed}[0][0] = 99
print(original${seed}[0][0])`,
        explanation: 'Shallow copy copies the outer list but inner lists are still shared. Use deepcopy for full isolation.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `Python mutable cache bug ${seed}`,
        hint: 'The cached object is mutated by callers.',
        buggyCode: `cache${seed} = {}
def get_roles${seed}(user_id):
    if user_id not in cache${seed}:
        cache${seed}[user_id] = ["reader"]
    return cache${seed}[user_id]`,
        fix: 'Return a copy of cached mutable data.',
        fixedCode: `cache${seed} = {}
def get_roles${seed}(user_id):
    if user_id not in cache${seed}:
        cache${seed}[user_id] = ["reader"]
    return list(cache${seed}[user_id])`,
        explanation: 'Returning the cached list lets external code mutate shared cached state.',
      }),
    ],
  },
  Java: {
    Easy: [
      (seed) => ({
        title: `Java integer division bug ${seed}`,
        hint: 'The decimal part is lost before assignment.',
        buggyCode: `double average${seed} = total / count;`,
        fix: 'Convert one operand to double before division.',
        fixedCode: `double average${seed} = (double) total / count;`,
        explanation: 'If both operands are integers, Java performs integer division first.',
      }),
      (seed) => ({
        title: `Java string equality bug ${seed}`,
        hint: 'String comparison uses == instead of equals().',
        buggyCode: `String name${seed} = new String("Alice");
if (name${seed} == "Alice") {
  System.out.println("Match");
}`,
        fix: 'Use equals() to compare string content.',
        fixedCode: `String name${seed} = new String("Alice");
if (name${seed}.equals("Alice")) {
  System.out.println("Match");
}`,
        explanation: '`==` compares references, not content. `equals()` compares string values.',
      }),
      (seed) => ({
        title: `Java null dereference bug ${seed}`,
        hint: 'The code assumes a value is not null.',
        buggyCode: `User user${seed} = findUser(id);
System.out.println(user${seed}.name);`,
        fix: 'Check for null before dereferencing.',
        fixedCode: `User user${seed} = findUser(id);
if (user${seed} != null) {
  System.out.println(user${seed}.name);
}`,
        explanation: 'If findUser returns null, dereferencing throws NullPointerException.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `Java optional get bug ${seed}`,
        hint: 'The value may be absent.',
        buggyCode: `Optional<User> user${seed} = findUser(id);
return user${seed}.get().email();`,
        fix: 'Handle the missing case explicitly.',
        fixedCode: `Optional<User> user${seed} = findUser(id);
return user${seed}.map(User::email).orElse("unknown");`,
        explanation: '`get()` throws when the Optional is empty. Handling absence keeps the code predictable.',
      }),
      (seed) => ({
        title: `Java array index out of bounds bug ${seed}`,
        hint: 'The loop condition is off by one.',
        buggyCode: `int[] arr${seed} = new int[10];
for (int i${seed} = 0; i${seed} <= arr${seed}.length; i${seed}++) {
  arr${seed}[i${seed}] = i${seed};
}`,
        fix: 'Use < instead of <= to stay within bounds.',
        fixedCode: `int[] arr${seed} = new int[10];
for (int i${seed} = 0; i${seed} < arr${seed}.length; i${seed}++) {
  arr${seed}[i${seed}] = i${seed};
}`,
        explanation: 'Arrays are zero-indexed with max index at length-1. `<=` tries to access one past the end.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `Java shared formatter bug ${seed}`,
        hint: 'The formatter is shared across threads.',
        buggyCode: `private static final SimpleDateFormat FORMAT${seed} =
    new SimpleDateFormat("yyyy-MM-dd");`,
        fix: 'Use the thread-safe java.time formatter.',
        fixedCode: `private static final DateTimeFormatter FORMAT${seed} =
    DateTimeFormatter.ISO_LOCAL_DATE;`,
        explanation: '`SimpleDateFormat` is mutable and not thread-safe. `DateTimeFormatter` is safer for shared use.',
      }),
    ],
  },
  'C++': {
    Easy: [
      (seed) => ({
        title: `C++ assignment condition bug ${seed}`,
        hint: 'The condition changes the variable instead of comparing it.',
        buggyCode: `if (status${seed} = 1) {
  cout << "ready";
}`,
        fix: 'Use equality comparison.',
        fixedCode: `if (status${seed} == 1) {
  cout << "ready";
}`,
        explanation: '`=` assigns and the assigned value is used as the condition. `==` compares values.',
      }),
      (seed) => ({
        title: `C++ pointer dereference bug ${seed}`,
        hint: 'The pointer is dereferenced before checking for null.',
        buggyCode: `int* ptr${seed} = getValue();
*ptr${seed} = 10;`,
        fix: 'Check for null before dereferencing.',
        fixedCode: `int* ptr${seed} = getValue();
if (ptr${seed} != nullptr) {
  *ptr${seed} = 10;
}`,
        explanation: 'Dereferencing a null pointer causes undefined behavior.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `C++ vector erase bug ${seed}`,
        hint: 'The loop index skips elements after erase shifts the vector.',
        buggyCode: `for (int i${seed} = 0; i${seed} < nums.size(); i${seed}++) {
  if (nums[i${seed}] < 0) nums.erase(nums.begin() + i${seed});
}`,
        fix: 'Use erase-remove or adjust iteration.',
        fixedCode: `nums.erase(
  remove_if(nums.begin(), nums.end(), [](int n) { return n < 0; }),
  nums.end()
);`,
        explanation: 'Erasing shifts later elements left, so incrementing `i` can skip the next value.',
      }),
      (seed) => ({
        title: `C++ iterator invalidation bug ${seed}`,
        hint: 'The iterator is used after the vector is resized.',
        buggyCode: `auto it${seed} = v.begin();
v.push_back(100);
cout << *it${seed};`,
        fix: 'Do not use iterators after mutations that might resize.',
        fixedCode: `auto val${seed} = *v.begin();
v.push_back(100);
cout << val${seed};`,
        explanation: 'Adding to a vector can reallocate memory, invalidating all iterators.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `C++ use after move bug ${seed}`,
        hint: 'The object is read after ownership has been moved away.',
        buggyCode: `auto item${seed} = make_unique<Item>();
items.push_back(std::move(item${seed}));
cout << item${seed}->name;`,
        fix: 'Read before moving or use the stored object.',
        fixedCode: `auto item${seed} = make_unique<Item>();
auto name = item${seed}->name;
items.push_back(std::move(item${seed}));
cout << name;`,
        explanation: 'After `std::move`, `item` no longer owns the object and should not be dereferenced.',
      }),
    ],
  },
  SQL: {
    Easy: [
      (seed) => ({
        title: `SQL missing quote bug ${seed}`,
        hint: 'A text value is written like an identifier.',
        buggyCode: `SELECT${seed} *
FROM users
WHERE role = admin;`,
        fix: 'Quote string literals.',
        fixedCode: `SELECT${seed} *
FROM users
WHERE role = 'admin';`,
        explanation: 'Unquoted `admin` is treated as a column or identifier, not a string value.',
      }),
      (seed) => ({
        title: `SQL NULL comparison bug ${seed}`,
        hint: 'Using = to compare with NULL never matches.',
        buggyCode: `SELECT${seed} *
FROM users
WHERE email = NULL;`,
        fix: 'Use IS NULL for NULL checks.',
        fixedCode: `SELECT${seed} *
FROM users
WHERE email IS NULL;`,
        explanation: 'In SQL, NULL is not equal to anything, even NULL. Use IS NULL or IS NOT NULL.',
      }),
    ],
    Medium: [
      (seed) => ({
        title: `SQL left join filter bug ${seed}`,
        hint: 'The WHERE clause removes rows that should survive the left join.',
        buggyCode: `SELECT${seed} u.name, o.id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.status = 'paid';`,
        fix: 'Move the right-table filter into the join condition.',
        fixedCode: `SELECT${seed} u.name, o.id
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.id AND o.status = 'paid';`,
        explanation: 'Filtering `o.status` in WHERE removes NULL joined rows and turns the result into an inner join.',
      }),
      (seed) => ({
        title: `SQL count distinct bug ${seed}`,
        hint: 'Counting NULL values gives unexpected results.',
        buggyCode: `SELECT${seed} COUNT(email)
FROM users;`,
        fix: 'Use COUNT(DISTINCT) or COUNT(*) depending on intent.',
        fixedCode: `SELECT${seed} COUNT(DISTINCT email)
FROM users;`,
        explanation: 'COUNT(column) skips NULL values. COUNT(*) counts all rows.',
      }),
    ],
    Hard: [
      (seed) => ({
        title: `SQL pagination drift bug ${seed}`,
        hint: 'Rows can move between pages when new data arrives.',
        buggyCode: `SELECT${seed} *
FROM posts
ORDER BY created_at DESC
LIMIT 20 OFFSET 40;`,
        fix: 'Use keyset pagination with a stable cursor.',
        fixedCode: `SELECT${seed} *
FROM posts
WHERE created_at < :last_seen_created_at
ORDER BY created_at DESC
LIMIT 20;`,
        explanation: 'Offset pagination can skip or duplicate rows as inserts change earlier pages.',
      }),
    ],
  },
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function normalize(value) {
  return value.trim().toLowerCase()
}

function uniqueByText(items, getText, existingTexts = []) {
  const seen = new Set(existingTexts.map(normalize))
  return items.filter((item) => {
    const text = normalize(getText(item))
    if (seen.has(text)) return false
    seen.add(text)
    return true
  })
}

function rotateUnique(items, getText, existingTexts, count) {
  return uniqueByText(items, getText, existingTexts).slice(0, count)
}

function extractJson(text) {
  const cleaned = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '')
  try {
    return JSON.parse(cleaned)
  } catch {
    const start = cleaned.indexOf('{')
    const end = cleaned.lastIndexOf('}')
    if (start === -1 || end === -1 || end <= start) return null
    try {
      return JSON.parse(cleaned.slice(start, end + 1))
    } catch {
      return null
    }
  }
}

async function postToGemini(prompt) {
  // Gemini API disabled - key has no model access
  // To fix: verify API key in Google Cloud Console and enable Generative Language API
  return null
}

function buildGeneratorPrompt(task, payload, shape) {
  return `Generate fresh programming practice content for CodeForge.
Task: ${task}
Return valid JSON only with this exact top-level shape: ${shape}
Avoid these existing items: ${JSON.stringify(payload.existingTitles || payload.existingQuestions || payload.existingTopics || [])}
Payload: ${JSON.stringify(payload)}
Rules:
- Make every item unique, practical, and interview-friendly.
- Code snippets must be short, runnable or easy to reason about, and not copied from common examples.
- Use the requested count exactly when possible.
- Do not include markdown, prose, or comments outside JSON.`
}

function normalizeCodeChallenge(challenge, fallbackType, fallbackLanguage) {
  if (!challenge?.title || !challenge?.code || !challenge?.prompt) return null
  return {
    id: challenge.id || makeId('cr-ai'),
    title: challenge.title,
    type: challenge.type || fallbackType,
    level: challenge.level || 'Medium',
    topic: challenge.topic || fallbackLanguage,
    time: challenge.time || '8 min',
    code: challenge.code,
    prompt: challenge.prompt,
    answer: challenge.answer || 'Review the code path and derive the result.',
    explanation: challenge.explanation || 'Trace variables step by step to verify the behavior.',
  }
}

function makeCodeFallback(language, difficulty, existingTitles, count) {
  const languages = language === 'All' ? practiceLanguages : [language]
  const generated = []
  const existingCount = existingTitles.length
  const difficultyTypes = {
    Easy: ['Predict Output'],
    Medium: ['Identify Bug'],
    Hard: ['Complexity Guess'],
    All: ['Predict Output', 'Identify Bug', 'Complexity Guess'],
  }

  languages.forEach((currentLanguage) => {
    const factories = (difficultyTypes[difficulty] || difficultyTypes.Medium).flatMap(
      (type) => codeFallbackFactories[currentLanguage]?.[type] || [],
    )
    const usePool = factories.length >= count ? [...factories] : null

    for (let index = 0; index < count; index += 1) {
      if (factories.length === 0) break
      const factoryIndex = usePool
        ? Math.floor(Math.random() * usePool.length)
        : Math.floor(Math.random() * factories.length)
      const factory = usePool ? usePool.splice(factoryIndex, 1)[0] : factories[factoryIndex]
      const seed = Date.now() + Math.floor(Math.random() * 10000) + existingCount + generated.length + index
      generated.push({
        type: currentLanguage,
        level: difficulty === 'All' ? 'Medium' : difficulty,
        topic: currentLanguage,
        time: `${6 + (seed % 6)} min`,
        ...factory(seed),
      })
    }
  })

  const baseMatches = codeFallbacks.filter(
    (challenge) =>
      (difficulty === 'All' || challenge.level === difficulty) &&
      (language === 'All' || challenge.topic === language || challenge.topic === 'DSA' || challenge.topic === 'Recursion'),
  )

  return rotateUnique(
    [...generated, ...baseMatches],
    (challenge) => challenge.code || challenge.prompt || challenge.title,
    existingTitles,
    count,
  ).map((challenge) => ({
    ...challenge,
    id: makeId('cr-generated'),
  }))
}

function normalizeDebugChallenge(challenge, fallbackLanguage, fallbackLevel) {
  if (!challenge?.title || !challenge?.buggyCode || !challenge?.fixedCode) return null
  const requestedLanguage = fallbackLanguage === 'All' ? null : fallbackLanguage
  const requestedLevel = fallbackLevel === 'All' ? null : fallbackLevel
  return {
    id: challenge.id || makeId('db-ai'),
    title: challenge.title,
    level: requestedLevel || challenge.level || 'Medium',
    language: requestedLanguage || challenge.language || 'JavaScript',
    hint: challenge.hint || 'Trace the data flow around the failing line.',
    buggyCode: challenge.buggyCode,
    fix: challenge.fix || 'Apply the corrected logic.',
    fixedCode: challenge.fixedCode,
    explanation: challenge.explanation || 'The fix addresses the root cause in the buggy snippet.',
  }
}

function makeDebugFallback(language, difficulty, existingTitles, count) {
  const chosenLanguages = language === 'All' ? debugLanguages : [language]
  const requestedLevel = difficulty === 'All' ? 'Medium' : difficulty
  const generated = []
  const existingCount = existingTitles.length

  chosenLanguages.forEach((currentLanguage) => {
    const factories = debugFallbackFactories[currentLanguage]?.[requestedLevel] || []
    const usePool = factories.length >= count ? [...factories] : null

    for (let index = 0; index < count; index += 1) {
      if (factories.length === 0) break
      const factoryIndex = usePool
        ? Math.floor(Math.random() * usePool.length)
        : Math.floor(Math.random() * factories.length)
      const factory = usePool ? usePool.splice(factoryIndex, 1)[0] : factories[factoryIndex]
      const seed = Date.now() + Math.floor(Math.random() * 10000) + existingCount * 7 + generated.length * 5 + index
      generated.push({
        level: requestedLevel,
        language: currentLanguage,
        ...factory(seed),
      })
    }
  })

  const staticMatches = debugFallbacks.filter(
    (challenge) =>
      (language === 'All' || challenge.language === language) &&
      (difficulty === 'All' || challenge.level === difficulty),
  )

  return rotateUnique(
    [...generated, ...staticMatches],
    (challenge) => challenge.buggyCode || challenge.fixedCode || challenge.title,
    existingTitles,
    count,
  ).map((challenge) => ({
    ...challenge,
    id: makeId('db-generated'),
  }))
}

async function postToGenerator(path, payload) {
  if (!apiBaseUrl) return null

  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) throw new Error('Generator request failed')
    return response.json()
  } catch (error) {
    console.warn('Using mock generator fallback:', error.message)
    return null
  }
}

async function postToOpenAI(prompt) {
  if (!openaiApiKey) return null

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: openaiModel,
        messages: [
          {
            role: 'system',
            content: 'You are a JSON generator. Return valid JSON only, matching the requested shape exactly.',
          },
          { role: 'user', content: prompt },
        ],
        temperature: 0.8,
        max_tokens: 1200,
      }),
    })

    if (!response.ok) throw new Error('OpenAI request failed')
    const data = await response.json()
    const text = data.choices?.[0]?.message?.content || ''
    return text ? extractJson(text) : null
  } catch (error) {
    console.warn('Using fallback OpenAI generator:', error.message)
    return null
  }
}

export async function generateQuizQuestions(
  subject,
  topic = '',
  existingQuestions = [],
  count = 5,
  language = 'JavaScript',
) {
  const apiResult = await postToGenerator('/fundamentals/questions', {
    subject,
    topic,
    existingQuestions,
    count,
    language,
  })

  if (apiResult?.questions?.length) {
    return uniqueByText(
      apiResult.questions,
      (question) => question.question,
      existingQuestions,
    )
  }

  const openaiResult = await postToOpenAI(
    buildGeneratorPrompt(
      'Create CS fundamentals quiz questions',
      { subject, topic, existingQuestions, count, language },
      '{ "questions": [{ "question": string, "answer": string, "explanation": string }] }',
    ),
  )

  if (openaiResult?.questions?.length) {
    return uniqueByText(
      openaiResult.questions.map((question) => ({
        id: question.id || makeId(`${subject.toLowerCase()}-q`),
        question: question.question,
        answer: question.answer,
        explanation: question.explanation,
      })),
      (question) => question.question,
      existingQuestions,
    ).slice(0, count)
  }

  const geminiResult = await postToGemini(
    buildGeneratorPrompt(
      'Create CS fundamentals quiz questions',
      { subject, topic, existingQuestions, count, language },
      '{ "questions": [{ "question": string, "answer": string, "explanation": string }] }',
    ),
  )

  if (geminiResult?.questions?.length) {
    return uniqueByText(
      geminiResult.questions.map((question) => ({
        id: question.id || makeId(`${subject.toLowerCase()}-q`),
        question: question.question,
        answer: question.answer,
        explanation: question.explanation,
      })),
      (question) => question.question,
      existingQuestions,
    ).slice(0, count)
  }

  const baseTopic = topic || quizTopics[subject]?.topics?.[0] || subject
  const baseQuestions = quizFallbacks[subject] ?? quizFallbacks.OS
  const topicQuestions = [
    [`Explain ${baseTopic} in ${subject} with one interview example.`, `${baseTopic} should be explained with definition, purpose, and a small example.`, `Use a ${language} flavored example if the concept connects to code or system design.`],
    [`What is a common mistake students make while answering ${baseTopic}?`, 'They give only a definition without trade-offs or use cases.', 'Interviewers usually expect what it is, why it exists, and where it can fail.'],
    [`Give one practical use case of ${baseTopic}.`, `${baseTopic} is useful when solving a concrete design or performance problem in ${subject}.`, 'A practical example makes the answer sound understood, not memorized.'],
    [`How would ${baseTopic} appear in a ${language} project?`, `It can appear through design choices, performance behavior, or data handling in ${language}.`, 'This bridges fundamentals with programming practice so the topic feels less theoretical.'],
    [`Write a short interview answer for ${baseTopic}.`, `Start with the definition, add why it matters, then mention one limitation or trade-off.`, 'A 3-part answer is easier to remember under interview pressure.'],
  ]

  const generated = [...topicQuestions, ...baseQuestions].map(
    ([question, answer, explanation]) => ({
      id: makeId(`${subject.toLowerCase()}-q`),
      question,
      answer,
      explanation,
    }),
  )

  return rotateUnique(
    generated,
    (question) => question.question,
    existingQuestions,
    count,
  ).map((question) => ({
    ...question,
    id: question.id ?? makeId(`${subject.toLowerCase()}-q`),
  }))
}

export async function generateFundamentalTopics(subject, existingTopics = []) {
  const apiResult = await postToGenerator('/fundamentals/topics', {
    subject,
    existingTopics,
  })
  if (apiResult?.topics?.length) {
    return uniqueByText(apiResult.topics, (topic) => topic, existingTopics)
  }

  const openaiResult = await postToOpenAI(
    buildGeneratorPrompt(
      'Create CS fundamentals topic names',
      { subject, existingTopics, count: 6 },
      '{ "topics": string[] }',
    ),
  )

  if (openaiResult?.topics?.length) {
    return uniqueByText(openaiResult.topics, (topic) => topic, existingTopics)
  }

  const geminiResult = await postToGemini(
    buildGeneratorPrompt(
      'Create CS fundamentals topic names',
      { subject, existingTopics, count: 6 },
      '{ "topics": string[] }',
    ),
  )

  if (geminiResult?.topics?.length) {
    return uniqueByText(geminiResult.topics, (topic) => topic, existingTopics)
  }

  const ideas = generatedTopicIdeas[subject] ?? []
  return uniqueByText(ideas, (topic) => topic, existingTopics).slice(0, 4)
}

export async function generateCodeReadingChallenges(
  language = 'JavaScript',
  difficulty = 'Medium',
  existingTitles = [],
  count = 3,
  existingKeys = [],
) {
  const apiResult = await postToGenerator('/code-reading/challenge', {
    language,
    difficulty,
    existingTitles,
    count,
  })
  if (apiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      apiResult.challenges
        .map((challenge) => normalizeCodeChallenge(challenge, 'Code Reading', language))
        .filter(Boolean),
      (challenge) => challenge.code || challenge.prompt || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }
  if (apiResult?.challenge) return [apiResult.challenge]

  const openaiResult = await postToOpenAI(
    buildGeneratorPrompt(
      'Create code reading challenges',
      { language, difficulty, existingTitles, count },
      '{ "challenges": [{ "title": string, "type": string, "level": string, "topic": string, "time": string, "code": string, "prompt": string, "answer": string, "explanation": string }] }',
    ),
  )

  if (openaiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      openaiResult.challenges
        .map((challenge) => normalizeCodeChallenge(challenge, 'Code Reading', language))
        .filter(Boolean),
      (challenge) => challenge.code || challenge.prompt || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }

  const geminiResult = await postToGemini(
    buildGeneratorPrompt(
      'Create code reading challenges',
      { language, difficulty, existingTitles, count },
      '{ "challenges": [{ "title": string, "type": string, "level": string, "topic": string, "time": string, "code": string, "prompt": string, "answer": string, "explanation": string }] }',
    ),
  )

  if (geminiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      geminiResult.challenges
        .map((challenge) => normalizeCodeChallenge(challenge, 'Code Reading', language))
        .filter(Boolean),
      (challenge) => challenge.code || challenge.prompt || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }

  return makeCodeFallback(language, difficulty, existingKeys.length > 0 ? existingKeys : existingTitles, count)
}

export async function generateDebugChallenges(
  language = 'JavaScript',
  difficulty = 'Medium',
  existingTitles = [],
  count = 3,
  existingKeys = [],
) {
  const apiResult = await postToGenerator('/debug/challenge', {
    language,
    difficulty,
    existingTitles,
    count,
  })
  if (apiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      apiResult.challenges
        .map((challenge) => normalizeDebugChallenge(challenge, language, difficulty))
        .filter(Boolean),
      (challenge) => challenge.buggyCode || challenge.fixedCode || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }
  if (apiResult?.challenge) {
    const challenge = normalizeDebugChallenge(apiResult.challenge, language, difficulty)
    return challenge ? [challenge] : []
  }

  const openaiResult = await postToOpenAI(
    buildGeneratorPrompt(
      'Create debugging challenges',
      { language, difficulty, existingTitles, count },
      '{ "challenges": [{ "title": string, "level": string, "language": string, "hint": string, "buggyCode": string, "fix": string, "fixedCode": string, "explanation": string }] }',
    ),
  )

  if (openaiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      openaiResult.challenges
        .map((challenge) => normalizeDebugChallenge(challenge, language, difficulty))
        .filter(Boolean),
      (challenge) => challenge.buggyCode || challenge.fixedCode || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }

  const geminiResult = await postToGemini(
    buildGeneratorPrompt(
      'Create debugging challenges',
      { language, difficulty, existingTitles, count },
      '{ "challenges": [{ "title": string, "level": string, "language": string, "hint": string, "buggyCode": string, "fix": string, "fixedCode": string, "explanation": string }] }',
    ),
  )

  if (geminiResult?.challenges?.length) {
    const dedupeSource = existingKeys.length > 0 ? existingKeys : existingTitles
    return uniqueByText(
      geminiResult.challenges
        .map((challenge) => normalizeDebugChallenge(challenge, language, difficulty))
        .filter(Boolean),
      (challenge) => challenge.buggyCode || challenge.fixedCode || challenge.title,
      dedupeSource,
    ).slice(0, count)
  }

  return makeDebugFallback(language, difficulty, existingKeys, count)
}
