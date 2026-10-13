// ─────────────────────────────────────────────────────────────────────────────
// Subject-wise Question Bank
// 300+ MCQ questions bundled offline — no API needed
// ─────────────────────────────────────────────────────────────────────────────

export const SUBJECTS = [
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    shortName: "DSA",
    icon: "code",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Arrays, linked lists, trees, graphs, sorting, searching, dynamic programming and more.",
    topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting", "Searching", "DP", "Recursion", "Heaps", "Tries", "Backtracking", "Greedy", "Sliding Window", "Two Pointers"],
    difficulty: "Medium–Hard",
  },
  {
    id: "dbms",
    name: "Database Management Systems",
    shortName: "DBMS",
    icon: "database",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "SQL, normalization, transactions, indexing, ER models, ACID properties.",
    topics: ["SQL", "Normalization", "Transactions", "Indexing", "ER Model", "ACID", "Joins", "Views", "Stored Procedures", "NoSQL", "Sharding", "Replication"],
    difficulty: "Medium",
  },
  {
    id: "os",
    name: "Operating Systems",
    shortName: "OS",
    icon: "cpu",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Processes, threads, scheduling, memory management, deadlocks, file systems.",
    topics: ["Processes", "Threads", "Scheduling", "Memory Management", "Deadlocks", "File Systems", "Semaphores", "Virtual Memory", "Paging", "Interrupts", "System Calls"],
    difficulty: "Medium",
  },
  {
    id: "systemdesign",
    name: "System Design",
    shortName: "Sys. Design",
    icon: "layers",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Scalability, load balancing, caching, databases, microservices, distributed systems.",
    topics: ["Scalability", "Load Balancing", "Caching", "Microservices", "CAP Theorem", "Databases", "Message Queues", "CDN", "API Design", "Rate Limiting", "Consistent Hashing"],
    difficulty: "Hard",
  },
  {
    id: "se",
    name: "Software Engineering",
    shortName: "SE",
    icon: "wrench",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "SDLC, design patterns, Agile, testing, UML, software metrics.",
    topics: ["SDLC", "Design Patterns", "Agile", "Testing", "UML", "Metrics", "SOLID", "CI/CD", "Code Review", "Version Control", "Refactoring"],
    difficulty: "Easy–Medium",
  },
  {
    id: "aiml",
    name: "AI / Machine Learning",
    shortName: "AI/ML",
    icon: "bot",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Supervised/unsupervised learning, neural networks, model evaluation, deep learning fundamentals.",
    topics: ["Supervised Learning", "Unsupervised Learning", "Neural Networks", "Evaluation", "Regression", "Classification", "CNNs", "RNNs", "Transformers", "Feature Engineering", "Cross-Validation"],
    difficulty: "Medium–Hard",
  },
  {
    id: "cn",
    name: "Computer Networks",
    shortName: "Networks",
    icon: "globe",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "OSI model, TCP/IP, HTTP, DNS, routing, subnetting, network security.",
    topics: ["OSI Model", "TCP/IP", "HTTP/HTTPS", "DNS", "Routing", "Subnetting", "Security", "TCP Handshake", "NAT", "VPN", "Firewalls", "CDN", "ARP"],
    difficulty: "Medium",
  },
  {
    id: "oop",
    name: "OOP Concepts",
    shortName: "OOP",
    icon: "dna",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Classes, objects, inheritance, polymorphism, encapsulation, abstraction, design principles.",
    topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction", "SOLID", "Design Patterns", "Composition", "Interfaces", "Singleton", "Factory", "Observer"],
    difficulty: "Easy–Medium",
  },
  {
    id: "webdev",
    name: "Web Development",
    shortName: "Web Dev",
    icon: "globe",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "HTML, CSS, JavaScript, React, REST APIs, browser rendering, web performance and security.",
    topics: ["HTML5", "CSS3", "JavaScript", "React", "REST APIs", "Browser Rendering", "Performance", "Web Security", "DOM", "CORS", "Cookies & Sessions", "Webpack"],
    difficulty: "Easy–Medium",
  },
  {
    id: "java",
    name: "Java Programming",
    shortName: "Java",
    icon: "code",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Core Java, JVM internals, collections, multithreading, generics, streams and Spring fundamentals.",
    topics: ["JVM", "Collections", "Generics", "Multithreading", "Streams", "Exception Handling", "Garbage Collection", "Interfaces", "Lambda", "Spring Basics", "JDBC"],
    difficulty: "Medium",
  },
  {
    id: "python",
    name: "Python Programming",
    shortName: "Python",
    icon: "code",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Python fundamentals, OOP, decorators, generators, comprehensions, and popular libraries.",
    topics: ["Basics", "OOP", "Decorators", "Generators", "List Comprehensions", "Exception Handling", "File I/O", "Modules", "NumPy/Pandas", "Testing", "Asyncio"],
    difficulty: "Easy–Medium",
  },
  {
    id: "cloud",
    name: "Cloud Computing",
    shortName: "Cloud",
    icon: "layers",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "AWS, Azure, GCP fundamentals, cloud architecture, serverless, containers and DevOps practices.",
    topics: ["IaaS/PaaS/SaaS", "AWS Core", "Serverless", "Containers", "Kubernetes", "DevOps", "CI/CD", "Auto Scaling", "Storage", "IAM", "Monitoring"],
    difficulty: "Medium",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    shortName: "Security",
    icon: "shield",
    color: "var(--accent)",
    gradient: "var(--accent-gradient)",
    description: "Cryptography, network security, OWASP Top 10, authentication, and penetration testing basics.",
    topics: ["Cryptography", "OWASP Top 10", "Authentication", "SQL Injection", "XSS", "CSRF", "Encryption", "Firewalls", "Hashing", "Certificates", "Penetration Testing"],
    difficulty: "Medium–Hard",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// QUESTIONS BY SUBJECT
// ─────────────────────────────────────────────────────────────────────────────

export const QUESTIONS = {

  // ── DSA ───────────────────────────────────────────────────────────────────
  dsa: [
    { id: "dsa_01", q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correct: 1, explanation: "Binary search halves the search space each iteration, giving O(log n) time complexity." },
    { id: "dsa_02", q: "Which data structure uses LIFO order?", options: ["Queue", "Stack", "Heap", "Array"], correct: 1, explanation: "A Stack follows Last In, First Out (LIFO) — the last element pushed is the first to be popped." },
    { id: "dsa_03", q: "What is the worst-case time complexity of QuickSort?", options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], correct: 1, explanation: "QuickSort's worst case is O(n²) when the pivot is always the smallest or largest element (e.g., already sorted input with naive pivot)." },
    { id: "dsa_04", q: "Which traversal of a BST gives sorted output?", options: ["Pre-order", "Post-order", "In-order", "Level-order"], correct: 2, explanation: "In-order traversal (Left → Root → Right) of a BST visits nodes in ascending sorted order." },
    { id: "dsa_05", q: "What is the space complexity of Merge Sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2, explanation: "Merge Sort requires O(n) auxiliary space to hold the merged arrays." },
    { id: "dsa_06", q: "Which data structure is best for implementing a priority queue efficiently?", options: ["Array", "Linked List", "Heap", "Stack"], correct: 2, explanation: "A Heap allows O(log n) insertion and O(1) access to the min/max element, making it ideal for priority queues." },
    { id: "dsa_07", q: "What is the time complexity of accessing an element in an array by index?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correct: 3, explanation: "Arrays provide direct index-based access in O(1) constant time." },
    { id: "dsa_08", q: "In a graph, what algorithm finds the shortest path in an unweighted graph?", options: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], correct: 1, explanation: "BFS explores nodes level by level, guaranteeing the shortest path in an unweighted graph." },
    { id: "dsa_09", q: "What is a balanced binary tree?", options: ["A tree where all leaves are at the same level", "A tree where no node has more than one child", "A tree where height difference of left and right subtrees is at most 1 for every node", "A tree with even number of nodes"], correct: 2, explanation: "A balanced BST maintains the height difference (balance factor) between left and right subtrees ≤ 1 at every node." },
    { id: "dsa_10", q: "What is dynamic programming?", options: ["A technique to solve problems by dividing them into independent sub-problems", "A technique that caches overlapping sub-problem results to avoid redundant computation", "Sorting algorithm with dynamic pivots", "A memory allocation strategy"], correct: 1, explanation: "Dynamic Programming solves problems by breaking them into overlapping sub-problems and storing results (memoization/tabulation) to avoid recomputation." },
    { id: "dsa_11", q: "Which sorting algorithm has the best average case time complexity?", options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"], correct: 2, explanation: "Merge Sort has a guaranteed O(n log n) time complexity in all cases (best, average, worst)." },
    { id: "dsa_12", q: "What is the height of a complete binary tree with n nodes?", options: ["n", "n/2", "⌊log₂n⌋", "2n"], correct: 2, explanation: "The height of a complete binary tree with n nodes is ⌊log₂n⌋." },
    { id: "dsa_13", q: "Which data structure is used in BFS?", options: ["Stack", "Queue", "Heap", "Tree"], correct: 1, explanation: "BFS uses a Queue (FIFO) to process nodes level by level." },
    { id: "dsa_14", q: "What is a hash collision?", options: ["When two different keys map to the same hash index", "When a hash function produces negative values", "When the hash table is full", "When two keys are identical"], correct: 0, explanation: "A collision occurs when two different keys produce the same hash value and map to the same index." },
    { id: "dsa_15", q: "What is the time complexity of inserting at the beginning of a singly linked list?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2, explanation: "Inserting at the head of a linked list only requires updating the head pointer, which is O(1)." },
    { id: "dsa_16", q: "Which algorithm is used to detect a cycle in a linked list?", options: ["Merge Sort", "Floyd's Tortoise and Hare", "Dijkstra's Algorithm", "KMP Algorithm"], correct: 1, explanation: "Floyd's Cycle Detection algorithm uses two pointers (slow and fast) to detect cycles in O(n) time and O(1) space." },
    { id: "dsa_17", q: "What is the purpose of a sentinel node in a linked list?", options: ["To store the count of nodes", "To act as a dummy head/tail to simplify edge-case handling", "To enable O(1) search", "To balance the list"], correct: 1, explanation: "Sentinel (dummy) nodes simplify code for insertions and deletions at list boundaries by eliminating special-case checks." },
    { id: "dsa_18", q: "Which graph algorithm finds the minimum spanning tree?", options: ["DFS", "BFS", "Kruskal's or Prim's", "Dijkstra's"], correct: 2, explanation: "Both Kruskal's and Prim's algorithms find the Minimum Spanning Tree of a weighted undirected graph." },
    { id: "dsa_19", q: "What does 'amortized O(1)' mean for dynamic arrays?", options: ["Every single operation takes O(1)", "The average cost per operation over a sequence is O(1)", "Only the last operation is O(1)", "Space is O(1)"], correct: 1, explanation: "Even though occasional resizing is O(n), when spread across all insertions the average (amortized) cost per insertion is O(1)." },
    { id: "dsa_20", q: "What is the Longest Common Subsequence (LCS) problem?", options: ["Find the longest shared substring (contiguous)", "Find the longest shared subsequence (not necessarily contiguous)", "Find the shortest path between two sequences", "Sort two sequences together"], correct: 1, explanation: "LCS finds the longest sequence of characters common to two strings, where characters need not be contiguous." },
    { id: "dsa_21", q: "In a max-heap, where is the maximum element stored?", options: ["Last leaf node", "Any leaf node", "Root node", "Middle node"], correct: 2, explanation: "In a max-heap, the root always contains the maximum element." },
    { id: "dsa_22", q: "What is tail recursion?", options: ["Recursion with no base case", "Recursion where the recursive call is the last operation", "Recursion that uses a loop", "Multi-level recursion"], correct: 1, explanation: "In tail recursion, the recursive call is the final action, allowing compilers to optimize it into iteration (tail call optimization)." },
    { id: "dsa_23", q: "What is the time complexity of building a heap from an array?", options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"], correct: 1, explanation: "Heapify from bottom-up takes O(n) time — a non-obvious but important result." },
    { id: "dsa_24", q: "Which technique divides a problem into independent sub-problems?", options: ["Dynamic Programming", "Greedy", "Divide and Conquer", "Backtracking"], correct: 2, explanation: "Divide and Conquer splits problems into independent sub-problems (unlike DP which has overlapping sub-problems)." },
    { id: "dsa_25", q: "What is a trie data structure used for?", options: ["Graph traversal", "Efficient string prefix search and autocomplete", "Sorting integers", "Hash collision resolution"], correct: 1, explanation: "A Trie (prefix tree) stores strings character by character, enabling efficient prefix-based searches in O(L) time." },
    { id: "dsa_26", q: "What is the worst-case time complexity of searching in a hash table?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correct: 2, explanation: "In the worst case (all keys collide), a hash table degrades to O(n) for search." },
    { id: "dsa_27", q: "What is a topological sort?", options: ["Sorting nodes of a graph by value", "Linear ordering of vertices in a DAG such that for every edge (u→v), u comes before v", "Sorting edges by weight", "Finding cycles in a graph"], correct: 1, explanation: "Topological sort produces a linear ordering of vertices in a Directed Acyclic Graph (DAG) respecting edge directions." },
    { id: "dsa_28", q: "Which problem is solved by Dijkstra's algorithm?", options: ["Minimum Spanning Tree", "Single-source shortest path in weighted graph with non-negative edges", "All-pairs shortest paths", "Cycle detection"], correct: 1, explanation: "Dijkstra's algorithm finds the shortest path from a single source to all vertices with non-negative edge weights." },
    { id: "dsa_29", q: "What is the two-pointer technique primarily used for?", options: ["Tree traversal", "Solving array/string problems efficiently by moving two indices", "Hash table collision resolution", "Graph BFS"], correct: 1, explanation: "Two pointers are used in sorted arrays/strings to solve problems like pair sums, removing duplicates, etc., in O(n) time." },
    { id: "dsa_30", q: "What is the difference between DFS and BFS?", options: ["DFS uses a queue, BFS uses a stack", "DFS uses a stack (or recursion) and explores depth-first; BFS uses a queue and explores breadth-first", "They are identical algorithms", "DFS is only for trees, BFS is only for graphs"], correct: 1, explanation: "DFS goes deep along each branch before backtracking (stack/recursion). BFS explores all neighbors at current depth before going deeper (queue)." },
  ],

  // ── DBMS ──────────────────────────────────────────────────────────────────
  dbms: [
    { id: "dbms_01", q: "What does ACID stand for in database transactions?", options: ["Atomicity, Consistency, Isolation, Durability", "Availability, Consistency, Integrity, Durability", "Atomicity, Concurrency, Isolation, Data", "Availability, Consistency, Isolation, Data"], correct: 0, explanation: "ACID — Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent transactions don't interfere), Durability (committed data persists)." },
    { id: "dbms_02", q: "What is a primary key?", options: ["A key that can have NULL values", "A unique identifier for each record in a table that cannot be NULL", "A foreign key in another table", "Any column in a table"], correct: 1, explanation: "A primary key uniquely identifies each row in a table; it must be unique and cannot contain NULL values." },
    { id: "dbms_03", q: "What is the purpose of normalization?", options: ["To increase data redundancy", "To reduce data redundancy and improve data integrity", "To improve query speed", "To add more columns"], correct: 1, explanation: "Normalization organizes data to reduce redundancy and prevent anomalies (insert, update, delete anomalies)." },
    { id: "dbms_04", q: "What is a foreign key?", options: ["A primary key in a child table", "A key that references the primary key in another (parent) table", "A key with NULL values", "A unique index on a column"], correct: 1, explanation: "A foreign key in a child table references the primary key in a parent table, enforcing referential integrity." },
    { id: "dbms_05", q: "Which SQL clause is used to filter groups?", options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], correct: 1, explanation: "HAVING filters groups after GROUP BY; WHERE filters individual rows before grouping." },
    { id: "dbms_06", q: "What is a deadlock in DBMS?", options: ["A table with no data", "A situation where two or more transactions are waiting for each other's locks indefinitely", "A query that never returns", "An index corruption"], correct: 1, explanation: "Deadlock occurs when transactions mutually wait for locks held by each other, causing a circular wait." },
    { id: "dbms_07", q: "What does the SQL JOIN clause do?", options: ["Deletes rows from multiple tables", "Combines rows from two or more tables based on a related column", "Creates a new table", "Sorts the result"], correct: 1, explanation: "JOIN combines rows from multiple tables based on a matching condition (usually a foreign key relationship)." },
    { id: "dbms_08", q: "What is the difference between DELETE and TRUNCATE?", options: ["They are identical", "DELETE removes specific rows and can be rolled back; TRUNCATE removes all rows faster and usually cannot be rolled back", "TRUNCATE removes specific rows", "DELETE is faster than TRUNCATE"], correct: 1, explanation: "DELETE is DML (can use WHERE, is logged, rollback-able); TRUNCATE is DDL (removes all rows, minimal logging, faster, usually not rollback-able)." },
    { id: "dbms_09", q: "What is an index in a database?", options: ["A backup of a table", "A data structure that speeds up data retrieval operations on a table", "A constraint on a column", "A stored procedure"], correct: 1, explanation: "An index is a data structure (usually B-tree) that allows faster lookup of rows without scanning the entire table." },
    { id: "dbms_10", q: "What is 3NF (Third Normal Form)?", options: ["A table with no repeated columns", "A relation in 2NF where every non-key attribute is non-transitively dependent on the primary key", "A table with a composite primary key", "A relation with no foreign keys"], correct: 1, explanation: "3NF requires: in 2NF, and no non-key attribute is transitively dependent on the primary key (no indirect dependencies)." },
    { id: "dbms_11", q: "What is the difference between INNER JOIN and LEFT JOIN?", options: ["No difference", "INNER JOIN returns only matching rows; LEFT JOIN returns all rows from the left table plus matching rows from the right", "LEFT JOIN returns only matching rows", "INNER JOIN returns all rows"], correct: 1, explanation: "INNER JOIN returns rows where there is a match in both tables. LEFT JOIN returns all rows from the left table, with NULLs for non-matching right-side rows." },
    { id: "dbms_12", q: "What is a view in SQL?", options: ["A physical copy of a table", "A virtual table based on the result of a SQL query", "A stored procedure", "An index on a table"], correct: 1, explanation: "A view is a virtual table defined by a SELECT query; it doesn't store data itself but provides a logical representation." },
    { id: "dbms_13", q: "What does the GROUP BY clause do?", options: ["Sorts data in ascending order", "Groups rows with the same values in specified columns so aggregate functions can be applied", "Filters rows", "Joins tables"], correct: 1, explanation: "GROUP BY groups rows sharing the same column values together, allowing aggregate functions like COUNT, SUM, AVG to be applied to each group." },
    { id: "dbms_14", q: "What is a transaction in DBMS?", options: ["A single SQL query", "A sequence of database operations treated as a single logical unit of work", "A database backup", "A schema change"], correct: 1, explanation: "A transaction is a sequence of operations executed as an atomic unit — either all succeed or all are rolled back." },
    { id: "dbms_15", q: "What is referential integrity?", options: ["Ensuring data is accurate and consistent", "A constraint ensuring foreign key values match existing primary key values in the referenced table", "Encrypting sensitive data", "Indexing all columns"], correct: 1, explanation: "Referential integrity ensures that every foreign key value matches an existing primary key value in the referenced table, preventing orphan records." },
    { id: "dbms_16", q: "What is the CAP theorem?", options: ["A theorem about data compression", "A theorem stating a distributed system can guarantee at most two of: Consistency, Availability, Partition Tolerance", "A normalization rule", "A database optimization technique"], correct: 1, explanation: "CAP theorem states that a distributed data store can only provide two of the three guarantees: Consistency, Availability, and Partition Tolerance." },
    { id: "dbms_17", q: "What is a stored procedure?", options: ["A saved SQL query (view)", "A precompiled collection of SQL statements stored in the database that can be executed repeatedly", "A database trigger", "An index"], correct: 1, explanation: "A stored procedure is a precompiled set of SQL statements saved in the database that can be called by name with parameters." },
    { id: "dbms_18", q: "Which SQL command is used to add a new column to an existing table?", options: ["INSERT", "UPDATE", "ALTER TABLE ... ADD COLUMN", "MODIFY TABLE"], correct: 2, explanation: "ALTER TABLE with ADD COLUMN modifies an existing table's structure to add a new column." },
    { id: "dbms_19", q: "What is sharding in databases?", options: ["Backing up a database", "Horizontally partitioning data across multiple database instances", "Creating indexes", "Normalizing a schema"], correct: 1, explanation: "Sharding splits a large database into smaller, horizontal partitions (shards) spread across multiple servers to improve scalability." },
    { id: "dbms_20", q: "What does EXPLAIN do in SQL?", options: ["Returns the definition of a table", "Shows the execution plan the query optimizer will use for a query", "Describes all tables in the database", "Runs a query in debug mode"], correct: 1, explanation: "EXPLAIN (or EXPLAIN ANALYZE) shows the query execution plan — how the database will process the query, including index usage and join strategy." },
    { id: "dbms_21", q: "What is denormalization?", options: ["The process of normalizing data", "Intentionally adding redundancy to improve read performance", "Removing all indexes", "Splitting one table into many"], correct: 1, explanation: "Denormalization adds controlled redundancy to a database to reduce the number of joins needed for queries, improving read performance at the cost of write complexity." },
    { id: "dbms_22", q: "What is the difference between SQL and NoSQL databases?", options: ["SQL is newer than NoSQL", "SQL uses structured tables with fixed schemas; NoSQL uses flexible schemas (document, key-value, graph, column-store)", "NoSQL does not support queries", "SQL cannot handle large data"], correct: 1, explanation: "SQL databases are relational with fixed schemas (MySQL, PostgreSQL). NoSQL databases are non-relational with flexible schemas suited for unstructured or semi-structured data (MongoDB, Redis, Cassandra)." },
    { id: "dbms_23", q: "What is an ER diagram?", options: ["A query execution plan", "An Entity-Relationship diagram showing entities, their attributes, and relationships", "A database backup format", "A schema migration script"], correct: 1, explanation: "An ER diagram is a visual representation showing entities (tables), their attributes (columns), and the relationships between them." },
    { id: "dbms_24", q: "What is the purpose of the COMMIT statement?", options: ["Rolls back all changes", "Permanently saves all changes made in the current transaction to the database", "Creates a savepoint", "Drops the current transaction"], correct: 1, explanation: "COMMIT permanently saves all changes made during the current transaction, making them visible to other transactions." },
    { id: "dbms_25", q: "What is a composite key?", options: ["A key made up of multiple columns together to uniquely identify a record", "A foreign key that references multiple tables", "A key that allows NULL values", "A key generated by the database automatically"], correct: 0, explanation: "A composite key uses two or more columns together as a unique identifier when no single column is sufficient." },
  ],

  // ── OS ────────────────────────────────────────────────────────────────────
  os: [
    { id: "os_01", q: "What is a process in an operating system?", options: ["A program stored on disk", "A program in execution with its own memory space and resources", "A function call", "A file system entry"], correct: 1, explanation: "A process is a program in execution — it includes the program code, current activity (PC, registers), and resources (memory, open files)." },
    { id: "os_02", q: "What is the difference between a process and a thread?", options: ["No difference", "A process is a heavyweight unit with its own memory; a thread is a lightweight unit that shares memory with other threads in the same process", "A thread is heavier than a process", "A process runs faster than a thread"], correct: 1, explanation: "Processes have separate memory spaces. Threads within the same process share memory and resources, making context switching between threads faster." },
    { id: "os_03", q: "What is a deadlock?", options: ["A slow process", "A situation where processes are stuck waiting for resources held by each other in a circular chain", "A corrupted file system", "An infinite loop in user code"], correct: 1, explanation: "Deadlock occurs when a set of processes are permanently blocked, each waiting for a resource held by another process in the set." },
    { id: "os_04", q: "What are the four necessary conditions for a deadlock (Coffman conditions)?", options: ["Starvation, Priority, Preemption, Circular wait", "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait", "Mutex, Semaphore, Monitor, Condition Variable", "CPU Bound, IO Bound, Memory Bound, Disk Bound"], correct: 1, explanation: "Coffman conditions: Mutual Exclusion (resource held exclusively), Hold and Wait (holding while waiting), No Preemption (resources can't be forcibly taken), Circular Wait (cyclic dependency chain)." },
    { id: "os_05", q: "What is virtual memory?", options: ["RAM installed on a graphics card", "A memory management technique that uses disk space to extend the apparent size of RAM", "Cache memory", "ROM memory"], correct: 1, explanation: "Virtual memory uses disk (swap space/page file) to give processes the illusion of more RAM than physically available." },
    { id: "os_06", q: "What is paging in OS?", options: ["Swapping processes to disk", "Dividing process memory into fixed-size pages mapped to physical frames", "File system journaling", "CPU scheduling"], correct: 1, explanation: "Paging divides logical memory into fixed-size pages and physical memory into same-size frames, eliminating external fragmentation." },
    { id: "os_07", q: "What is the difference between preemptive and non-preemptive scheduling?", options: ["Preemptive allows OS to forcibly take CPU from a running process; non-preemptive waits for the process to voluntarily give up CPU", "No difference", "Non-preemptive is faster", "Preemptive only works on multi-core systems"], correct: 0, explanation: "Preemptive scheduling: OS can interrupt and context-switch a running process. Non-preemptive: process runs until it finishes or blocks voluntarily." },
    { id: "os_08", q: "What is the Round Robin scheduling algorithm?", options: ["Shortest job first", "Each process gets a fixed time quantum (time slice) in cyclic order", "First come first served only", "Priority-based scheduling"], correct: 1, explanation: "Round Robin assigns each process a fixed time quantum cyclically, ensuring fair CPU sharing among all processes." },
    { id: "os_09", q: "What is a semaphore?", options: ["A file lock", "A synchronization primitive (integer variable) used to control access to shared resources", "A type of process", "A memory page"], correct: 1, explanation: "A semaphore is an integer used for process synchronization. Binary semaphores act like mutex locks; counting semaphores control access to a pool of resources." },
    { id: "os_10", q: "What is thrashing in OS?", options: ["CPU overheating", "A condition where the system spends more time swapping pages than executing processes due to insufficient memory", "Disk fragmentation", "Too many threads"], correct: 1, explanation: "Thrashing occurs when a system has too little memory — processes constantly page fault and spend most time in I/O waiting for pages rather than doing useful work." },
    { id: "os_11", q: "What does a context switch involve?", options: ["Switching between two different programs on disk", "Saving the state of the current process and restoring the state of the next process to be run", "Changing the CPU frequency", "Swapping two files"], correct: 1, explanation: "A context switch saves the current process's CPU state (registers, PC, etc.) and loads another process's saved state so it can continue execution." },
    { id: "os_12", q: "What is the purpose of the OS kernel?", options: ["To provide a graphical user interface", "To act as the core of the OS managing hardware resources, process scheduling, memory, and I/O", "To store application data", "To run user applications directly"], correct: 1, explanation: "The kernel is the core of the OS — it manages CPU scheduling, memory allocation, device drivers, and system calls between user programs and hardware." },
    { id: "os_13", q: "What is a race condition?", options: ["CPU running at full speed", "A bug where the outcome depends on the unpredictable timing/ordering of multiple threads accessing shared data", "A scheduling algorithm", "Disk I/O bottleneck"], correct: 1, explanation: "A race condition occurs when multiple threads access shared data concurrently and the result depends on the order of execution, leading to unpredictable bugs." },
    { id: "os_14", q: "What is the purpose of a page table?", options: ["To store disk file locations", "To map virtual page numbers to physical frame numbers for address translation", "To schedule processes", "To manage semaphores"], correct: 1, explanation: "The page table is a data structure used by the OS to translate virtual addresses (logical page numbers) to physical memory frame addresses." },
    { id: "os_15", q: "What is the difference between internal and external fragmentation?", options: ["No difference", "Internal fragmentation: wasted space inside allocated memory blocks; External fragmentation: free memory exists but is scattered in small non-contiguous pieces", "External is inside allocated blocks", "Internal is between processes"], correct: 1, explanation: "Internal fragmentation: allocated block is larger than requested (wasted space inside). External fragmentation: enough total free memory exists but it's fragmented into small pieces that can't satisfy a large request." },
    { id: "os_16", q: "What is a mutex?", options: ["A type of process", "A mutual exclusion lock that ensures only one thread can access a critical section at a time", "A scheduling algorithm", "An I/O device"], correct: 1, explanation: "A mutex (mutual exclusion lock) allows only one thread at a time to enter a critical section, preventing race conditions." },
    { id: "os_17", q: "What is LRU page replacement?", options: ["Replace the most recently used page", "Replace the page that has not been used for the longest time", "Replace a random page", "Replace the first page loaded"], correct: 1, explanation: "LRU (Least Recently Used) replaces the page that was accessed least recently, assuming recently used pages are likely to be used again soon." },
    { id: "os_18", q: "What is a system call?", options: ["A function call between two user programs", "An interface that allows user programs to request services from the OS kernel", "A hardware interrupt", "A network request"], correct: 1, explanation: "System calls are the interface between user programs and the OS kernel — they allow programs to request privileged services like file I/O, memory allocation, and process creation." },
    { id: "os_19", q: "What is the difference between multiprogramming and multitasking?", options: ["They are the same", "Multiprogramming keeps multiple programs in memory to maximize CPU utilization; multitasking rapidly switches between processes giving illusion of simultaneous execution", "Multitasking requires multiple CPUs", "Multiprogramming only works on single-core CPUs"], correct: 1, explanation: "Multiprogramming: multiple programs loaded in memory, CPU switches when one blocks on I/O. Multitasking: time-sharing that switches rapidly between processes giving users the feel of simultaneous execution." },
    { id: "os_20", q: "What is the Banker's Algorithm used for?", options: ["CPU scheduling", "Memory allocation only", "Deadlock avoidance by checking if resource allocation leaves the system in a safe state", "Page replacement"], correct: 2, explanation: "The Banker's Algorithm is a deadlock avoidance algorithm that checks if granting a resource request leaves the system in a safe state where all processes can eventually complete." },
    { id: "os_21", q: "What is the difference between a hard link and a soft link (symbolic link)?", options: ["No difference", "Hard link points directly to inode (same data); soft link points to the filename (can cross file systems, breaks if target is deleted)", "Soft link is faster", "Hard link can cross file systems"], correct: 1, explanation: "Hard link: another directory entry pointing to the same inode. Soft link: a shortcut pointing to a path name; it breaks if the target is moved or deleted." },
    { id: "os_22", q: "What is the critical section problem?", options: ["A problem with large file systems", "The challenge of ensuring that only one process executes in the code section accessing shared resources at a time", "A CPU overload problem", "A memory leak issue"], correct: 1, explanation: "The critical section problem is about protecting the code region where shared resources are accessed, ensuring mutual exclusion, progress, and bounded waiting." },
    { id: "os_23", q: "What is demand paging?", options: ["Loading all pages of a process at startup", "Loading pages into memory only when they are actually needed (on page fault)", "Allocating fixed memory at process creation", "Pre-loading frequently used pages"], correct: 1, explanation: "Demand paging loads pages only when needed — a page fault triggers loading from disk, reducing initial load time and memory usage." },
    { id: "os_24", q: "What is the difference between a monolithic kernel and a microkernel?", options: ["No difference", "Monolithic kernel runs all OS services in kernel space; microkernel runs minimal services in kernel space and rest in user space", "Microkernel is larger", "Monolithic kernel is slower"], correct: 1, explanation: "Monolithic: all OS services (drivers, file system, networking) run in kernel space — fast but large. Microkernel: only essential services run in kernel; others run as user-space processes — safer but slower due to IPC." },
    { id: "os_25", q: "What is an interrupt?", options: ["A software bug", "A signal to the processor indicating that an event requiring attention has occurred, causing it to pause current execution", "A type of system call", "A scheduling algorithm"], correct: 1, explanation: "An interrupt is a hardware or software signal that causes the CPU to pause its current task, save state, and execute an interrupt handler (ISR) to respond to the event." },
  ],

  // ── System Design ─────────────────────────────────────────────────────────
  systemdesign: [
    { id: "sd_01", q: "What is horizontal scaling?", options: ["Adding more CPU/RAM to a single server", "Adding more servers to distribute the load", "Increasing disk size", "Upgrading the OS"], correct: 1, explanation: "Horizontal scaling (scale out) adds more servers to distribute load. Vertical scaling (scale up) increases resources on a single server." },
    { id: "sd_02", q: "What is a load balancer?", options: ["A database optimization technique", "A component that distributes incoming network traffic across multiple servers", "A caching layer", "A message queue"], correct: 1, explanation: "A load balancer distributes incoming requests across multiple backend servers to ensure no single server is overwhelmed, improving availability and throughput." },
    { id: "sd_03", q: "What does CDN stand for and what is its purpose?", options: ["Central Data Node — centralize all data", "Content Delivery Network — distribute static content geographically closer to users to reduce latency", "Cloud Data Network — backup data in cloud", "Core Distribution Node — route traffic"], correct: 1, explanation: "A CDN is a distributed network of servers that caches and serves static content (images, JS, CSS) from locations geographically close to users, reducing latency." },
    { id: "sd_04", q: "What is caching and when should you use it?", options: ["Storing data permanently", "Temporarily storing frequently accessed data in fast storage to reduce latency and backend load", "Compressing data", "Encrypting data"], correct: 1, explanation: "Caching stores frequently-read data in fast memory (Redis, Memcached) to avoid expensive repeated database queries or computations." },
    { id: "sd_05", q: "What is the CAP theorem?", options: ["A caching strategy", "A theorem stating that a distributed system can guarantee at most two of: Consistency, Availability, Partition Tolerance", "A compression algorithm", "A CPU scheduling policy"], correct: 1, explanation: "CAP theorem: in a distributed system, you can only guarantee 2 of 3: Consistency (all nodes see same data), Availability (every request gets a response), Partition Tolerance (system works despite network partitions)." },
    { id: "sd_06", q: "What is a message queue?", options: ["A priority queue in memory", "An asynchronous communication mechanism where producers send messages to a queue and consumers process them independently", "A database table", "A network socket"], correct: 1, explanation: "Message queues (Kafka, RabbitMQ, SQS) enable asynchronous decoupled communication between services, with producers and consumers working at different rates." },
    { id: "sd_07", q: "What is the difference between SQL and NoSQL for system design?", options: ["SQL is always better", "SQL: relational, ACID, structured; NoSQL: flexible schemas, high scalability, eventual consistency — choose based on use case", "NoSQL is always better", "They are the same"], correct: 1, explanation: "SQL is best for structured data with complex relationships and transactions. NoSQL is better for large-scale, unstructured/semi-structured data with horizontal scalability needs." },
    { id: "sd_08", q: "What is database sharding?", options: ["Making database backups", "Horizontally partitioning data across multiple database instances (shards) based on a shard key", "Creating read replicas", "Encrypting the database"], correct: 1, explanation: "Sharding splits data across multiple database servers (shards) to distribute load. Each shard holds a subset of data, determined by a shard key (e.g., user ID)." },
    { id: "sd_09", q: "What is the difference between synchronous and asynchronous communication in microservices?", options: ["No difference", "Synchronous: service waits for a response (REST/gRPC); Asynchronous: service sends message and continues without waiting (message queue)", "Async is always better", "Sync is always better"], correct: 1, explanation: "Sync: caller waits for response (tight coupling, simpler). Async: caller sends message to queue and continues (loose coupling, better resilience, harder to debug)." },
    { id: "sd_10", q: "What is rate limiting?", options: ["Limiting database size", "Controlling the number of requests a client can make to a service within a time window", "Limiting CPU usage", "Bandwidth compression"], correct: 1, explanation: "Rate limiting restricts how many requests a client can make in a given period (e.g., 100 req/min), preventing abuse, DDoS attacks, and protecting service capacity." },
    { id: "sd_11", q: "What is a reverse proxy?", options: ["A client-side cache", "A server that sits between clients and backend servers, forwarding client requests to appropriate servers", "A DNS server", "A firewall"], correct: 1, explanation: "A reverse proxy (Nginx, HAProxy) sits in front of backend servers — it handles SSL termination, load balancing, caching, and protects backend servers from direct exposure." },
    { id: "sd_12", q: "What is eventual consistency?", options: ["Data is always consistent", "In distributed systems, all nodes will eventually converge to the same value given enough time without new updates", "Transactions always roll back", "Consistency is eventually abandoned"], correct: 1, explanation: "Eventual consistency is a consistency model used in distributed systems: updates propagate asynchronously, so nodes may temporarily have different views but will eventually agree." },
    { id: "sd_13", q: "What is a microservices architecture?", options: ["A single large application", "An architectural style that structures an application as a collection of small, independently deployable services", "A database design pattern", "A frontend framework"], correct: 1, explanation: "Microservices decompose an application into small, independently deployable services each responsible for a specific business capability, enabling independent scaling and deployment." },
    { id: "sd_14", q: "What is a circuit breaker pattern?", options: ["A hardware protection mechanism", "A pattern that detects failures and prevents cascading failures by stopping requests to a failing service", "A database connection pool", "A network switch"], correct: 1, explanation: "The circuit breaker pattern monitors calls to a service; when failures exceed a threshold, the circuit 'opens' and requests fail fast instead of timing out, preventing cascading failures." },
    { id: "sd_15", q: "What is the difference between latency and throughput?", options: ["They are the same", "Latency: time for a single request to complete; Throughput: number of requests processed per unit time", "Throughput measures individual requests", "Latency measures total capacity"], correct: 1, explanation: "Latency = delay for one request (milliseconds). Throughput = total requests processed per second (RPS/TPS). They are related but distinct performance metrics." },
    { id: "sd_16", q: "What is a write-through cache?", options: ["Cache that only stores reads", "Cache where writes go simultaneously to both cache and database", "Cache that writes only to disk", "Cache that defers writes"], correct: 1, explanation: "Write-through: every write updates both the cache and database simultaneously — strong consistency but slightly higher write latency. Contrast with write-back (writes to cache first, syncs to DB later)." },
    { id: "sd_17", q: "What is consistent hashing?", options: ["A hashing algorithm with no collisions", "A technique for distributing keys across nodes so that adding/removing nodes minimizes remapping", "A database normalization technique", "A load balancing algorithm based on CPU usage"], correct: 1, explanation: "Consistent hashing maps keys and nodes to a hash ring. When nodes are added/removed, only K/N keys are remapped (K=keys, N=nodes), minimizing disruption — crucial for distributed caches." },
    { id: "sd_18", q: "What is an API gateway?", options: ["A database connection pool", "A server that acts as the single entry point for all client requests, routing them to appropriate microservices", "A firewall", "A CDN edge node"], correct: 1, explanation: "An API gateway is the entry point for all clients — it handles routing, authentication, rate limiting, SSL termination, and request/response transformation before forwarding to microservices." },
    { id: "sd_19", q: "What is the difference between a relational and a document database?", options: ["No difference", "Relational: stores data in tables with fixed schema; Document: stores data as flexible JSON-like documents", "Document databases support SQL", "Relational databases can't do joins"], correct: 1, explanation: "Relational (MySQL, PostgreSQL): structured tables, fixed schema, strong consistency, SQL. Document (MongoDB): flexible schema, stores self-contained JSON documents, horizontally scalable." },
    { id: "sd_20", q: "What is the purpose of a health check endpoint?", options: ["To test user authentication", "To allow load balancers and monitoring systems to verify a service instance is running correctly", "To measure API latency", "To expose database metrics"], correct: 1, explanation: "Health check endpoints (e.g., /health) allow load balancers, orchestrators (Kubernetes), and monitoring tools to determine if a service is healthy and should receive traffic." },
    { id: "sd_21", q: "What is the two-phase commit (2PC) protocol?", options: ["A two-step authentication process", "A distributed transaction protocol ensuring atomicity across multiple services/databases", "A database replication method", "A caching strategy"], correct: 1, explanation: "2PC ensures atomic distributed transactions: Phase 1 (Prepare) — coordinator asks all participants if they can commit; Phase 2 (Commit/Abort) — all commit or all rollback based on responses." },
    { id: "sd_22", q: "What is observability in distributed systems?", options: ["Monitoring CPU usage only", "The ability to understand a system's internal state from external outputs: metrics, logs, and traces", "Network traffic analysis", "User behavior analytics"], correct: 1, explanation: "Observability = Metrics (Prometheus) + Logging (ELK Stack) + Tracing (Jaeger). Together they allow diagnosing issues in complex distributed systems." },
    { id: "sd_23", q: "What is the saga pattern?", options: ["A database normalization technique", "A pattern for managing distributed transactions using a sequence of local transactions with compensating actions on failure", "A caching pattern", "A REST API design standard"], correct: 1, explanation: "The Saga pattern manages long-running distributed transactions as a sequence of local transactions. If one step fails, compensating transactions are executed to undo completed steps." },
    { id: "sd_24", q: "What is blue-green deployment?", options: ["Deploying to cloud (blue) and on-premise (green)", "Running two identical production environments and switching traffic instantly to minimize downtime during deployments", "A database migration strategy", "A two-datacenter replication setup"], correct: 1, explanation: "Blue-green deployment: maintain two identical environments (blue=live, green=new version). Deploy to green, test it, then switch traffic. Enables instant rollback by switching back." },
    { id: "sd_25", q: "Why use a message queue instead of direct service-to-service calls?", options: ["Message queues are always faster", "For decoupling, load leveling, fault tolerance — consumers can process at their own rate and messages aren't lost if a service is temporarily down", "To avoid writing any code", "For synchronous communication"], correct: 1, explanation: "Message queues decouple producers from consumers, provide buffering during traffic spikes (load leveling), ensure message durability, and allow independent scaling of producers and consumers." },
  ],

  // ── SE ────────────────────────────────────────────────────────────────────
  se: [
    { id: "se_01", q: "What does SOLID stand for in software engineering?", options: ["Single, Open, Liskov, Interface, Dependency", "Scalable, Optimized, Lightweight, Integrated, Distributed", "Simple, Object-oriented, Loosely-coupled, Independent, Deployable", "None of the above"], correct: 0, explanation: "SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — principles for writing maintainable OOP code." },
    { id: "se_02", q: "What is the Agile development methodology?", options: ["A sequential, phase-by-phase approach", "An iterative, incremental approach emphasizing collaboration, flexibility, and frequent delivery of working software", "A documentation-heavy approach", "A single long sprint approach"], correct: 1, explanation: "Agile is an iterative, incremental framework delivering software in short sprints with continuous feedback, adapting to changing requirements rather than following a rigid plan." },
    { id: "se_03", q: "What is the difference between unit testing and integration testing?", options: ["No difference", "Unit testing tests individual components in isolation; Integration testing tests how multiple components work together", "Integration testing tests one unit at a time", "Unit testing tests the whole system"], correct: 1, explanation: "Unit tests: test individual functions/classes in isolation with mocks. Integration tests: test interactions between multiple components/services working together." },
    { id: "se_04", q: "What is a design pattern?", options: ["A UI layout template", "A reusable solution to a commonly occurring problem in software design", "A coding style guide", "A database schema template"], correct: 1, explanation: "Design patterns are proven, reusable solutions to common software design problems. Examples: Singleton, Factory, Observer, Strategy (GoF patterns)." },
    { id: "se_05", q: "What is TDD (Test-Driven Development)?", options: ["Writing tests after the code", "Writing tests before writing the actual code (Red-Green-Refactor cycle)", "Only testing UI components", "Automated testing in production"], correct: 1, explanation: "TDD: write a failing test (Red) → write minimum code to pass it (Green) → refactor for quality (Refactor). This cycle ensures tests drive the design." },
    { id: "se_06", q: "What is continuous integration (CI)?", options: ["Manual code review process", "The practice of frequently merging code changes and automatically building and testing the merged code", "Deploying code to production automatically", "Weekly code releases"], correct: 1, explanation: "CI: developers frequently integrate code into a shared repository, triggering automated builds and tests to detect integration issues early." },
    { id: "se_07", q: "What is a code smell?", options: ["Code with syntax errors", "An indicator in code that suggests a deeper design problem or violation of good practices", "A security vulnerability", "Slow code"], correct: 1, explanation: "Code smells are surface indicators of potential design problems: long methods, god classes, duplicated code, magic numbers, etc. They are refactoring triggers." },
    { id: "se_08", q: "What is the difference between black-box and white-box testing?", options: ["Black box tests performance; white box tests functionality", "Black-box: tests behavior without knowing internals; White-box: tests by examining internal code structure", "They are the same", "Black box is for security testing only"], correct: 1, explanation: "Black-box: tester only knows inputs/outputs, not internal code. White-box (glass-box): tester knows internal code structure and writes tests based on code paths." },
    { id: "se_09", q: "What is the waterfall model?", options: ["An agile framework", "A linear sequential SDLC model where each phase must be completed before the next begins", "An iterative development approach", "A continuous deployment model"], correct: 1, explanation: "Waterfall: Requirements → Design → Implementation → Testing → Deployment → Maintenance. Linear and sequential — works best for well-understood, stable requirements." },
    { id: "se_10", q: "What is refactoring?", options: ["Rewriting software from scratch", "Restructuring existing code without changing its external behavior to improve readability, maintainability, or performance", "Adding new features", "Fixing bugs"], correct: 1, explanation: "Refactoring improves internal code structure (renaming, extracting methods, removing duplication) without altering observable behavior or functionality." },
    { id: "se_11", q: "What is version control and why is it important?", options: ["A method to version APIs", "A system that tracks changes to code over time, enables collaboration, branching, and rollback to previous versions", "A deployment strategy", "A testing framework"], correct: 1, explanation: "Version control (Git) tracks the complete history of code changes, enables multiple developers to collaborate via branching/merging, and allows reverting to any previous state." },
    { id: "se_12", q: "What is the Observer design pattern?", options: ["An object that observes memory usage", "A pattern where an object (subject) maintains a list of dependents (observers) and notifies them of state changes", "A testing pattern", "A database pattern"], correct: 1, explanation: "Observer pattern: Subject notifies all registered Observers when its state changes. Used in event systems, MVC (Model notifying View), and reactive programming." },
    { id: "se_13", q: "What is coupling in software design?", options: ["The number of methods in a class", "The degree of interdependence between software modules", "The number of tests written", "Code duplication"], correct: 1, explanation: "Coupling measures how much modules depend on each other. Low coupling (loose) is desirable — modules can change independently. High coupling (tight) makes changes risky and rippling." },
    { id: "se_14", q: "What is cohesion in software design?", options: ["The relationship between classes", "The degree to which elements within a module belong together and serve a single, well-defined purpose", "Code duplication", "The number of dependencies"], correct: 1, explanation: "Cohesion measures how strongly related and focused the responsibilities of a single module/class are. High cohesion is desirable — a class does one thing well." },
    { id: "se_15", q: "What is a software architecture?", options: ["A project timeline", "The high-level structure of a software system defining components, their relationships, and guiding principles", "A UI design", "A database schema"], correct: 1, explanation: "Software architecture defines the system's high-level structure: major components, how they interact, quality attribute decisions (scalability, security, performance), and design constraints." },
    { id: "se_16", q: "What is the Singleton design pattern?", options: ["A class with only one method", "A pattern ensuring a class has only one instance and provides a global access point to it", "A pattern for creating multiple objects", "A database connection pattern"], correct: 1, explanation: "Singleton restricts instantiation of a class to exactly one object and provides a global access point. Used for shared resources like configurations, thread pools, and loggers." },
    { id: "se_17", q: "What is the Factory design pattern?", options: ["A pattern for building UI components", "A creational pattern that provides an interface for creating objects without specifying their exact class", "A structural pattern", "A testing pattern"], correct: 1, explanation: "Factory Method/Abstract Factory: defines an interface for object creation, letting subclasses decide which class to instantiate. Decouples object creation from client code." },
    { id: "se_18", q: "What is regression testing?", options: ["Testing new features only", "Testing previously working functionality to ensure new changes haven't broken it", "Performance testing", "Security testing"], correct: 1, explanation: "Regression testing re-runs existing tests after changes to verify that new code hasn't broken previously working functionality." },
    { id: "se_19", q: "What does DRY stand for?", options: ["Data Recovery Yield", "Don't Repeat Yourself — every piece of knowledge should have a single, authoritative representation", "Dynamic Resource Yield", "Direct Reference Yield"], correct: 1, explanation: "DRY principle: avoid duplicating logic. Every piece of business logic should exist in one place. Violations lead to inconsistencies when the same logic needs updating in multiple places." },
    { id: "se_20", q: "What is technical debt?", options: ["Cost of software licenses", "The implied future cost of rework caused by choosing a quick, expedient solution now instead of a proper one", "The cost of hiring developers", "Server infrastructure costs"], correct: 1, explanation: "Technical debt is the accumulated future cost of maintaining poorly written or quick-fix code. Like financial debt, it accrues 'interest' making future changes harder and costlier." },
    { id: "se_21", q: "What is continuous deployment (CD)?", options: ["The same as CI", "Automatically deploying every code change that passes all tests to production", "Weekly manual deployments", "Deploying only to staging"], correct: 1, explanation: "Continuous Deployment: every commit that passes the CI pipeline is automatically deployed to production. It requires comprehensive automated testing and monitoring." },
    { id: "se_22", q: "What is a sprint in Scrum?", options: ["A final product release", "A fixed-length iteration (typically 1-4 weeks) in which a Scrum team works to complete a set of selected backlog items", "A code review session", "A bug-fixing phase"], correct: 1, explanation: "A sprint is a time-boxed iteration in Scrum (usually 2 weeks) during which the team commits to completing a set of stories from the backlog, resulting in a potentially shippable product increment." },
    { id: "se_23", q: "What is the MVC pattern?", options: ["Model-View-Control", "Model-View-Controller — separates application into data (Model), UI (View), and business logic (Controller)", "Multi-View-Component", "Module-View-Class"], correct: 1, explanation: "MVC: Model (data/business logic), View (UI/presentation), Controller (handles input, coordinates Model and View). Promotes separation of concerns in UI applications." },
    { id: "se_24", q: "What is load testing?", options: ["Testing on different operating systems", "Testing system behavior and performance under expected and peak load conditions", "Testing individual units", "Security penetration testing"], correct: 1, explanation: "Load testing simulates expected production load to verify the system meets performance requirements (response times, throughput). Stress testing pushes beyond expected limits to find breaking points." },
    { id: "se_25", q: "What is the Open/Closed Principle (OCP)?", options: ["Open-source code should be closed", "Software entities should be open for extension but closed for modification", "All classes should be open for modification", "Open APIs should be closed to public"], correct: 1, explanation: "OCP: you should be able to extend a module's behavior without modifying its source code — achieved through abstraction, interfaces, and inheritance." },
  ],

  // ── AI/ML ─────────────────────────────────────────────────────────────────
  aiml: [
    { id: "aiml_01", q: "What is the difference between supervised and unsupervised learning?", options: ["No difference", "Supervised: uses labeled data; Unsupervised: finds patterns in unlabeled data", "Unsupervised uses labels", "Supervised doesn't require training data"], correct: 1, explanation: "Supervised learning trains on labeled input-output pairs (classification, regression). Unsupervised learning discovers patterns in unlabeled data (clustering, dimensionality reduction)." },
    { id: "aiml_02", q: "What is overfitting?", options: ["Model performs poorly on training data", "Model learns training data too well including noise, failing to generalize to new unseen data", "Model trains too slowly", "Model has too few parameters"], correct: 1, explanation: "Overfitting: model memorizes training data (including noise) and performs well on training set but poorly on new data. Solutions: regularization, more data, simpler model, dropout." },
    { id: "aiml_03", q: "What is the difference between precision and recall?", options: ["They are the same", "Precision: of all positive predictions, how many are correct; Recall: of all actual positives, how many were identified", "Recall is for negative samples", "Precision measures model speed"], correct: 1, explanation: "Precision = TP/(TP+FP) — measures exactness. Recall = TP/(TP+FN) — measures completeness. F1 score is their harmonic mean." },
    { id: "aiml_04", q: "What is gradient descent?", options: ["A feature selection method", "An optimization algorithm that iteratively adjusts model parameters in the direction that minimizes the loss function", "A classification algorithm", "A data normalization technique"], correct: 1, explanation: "Gradient descent: compute the gradient (slope) of the loss w.r.t. parameters, then step in the negative gradient direction. Variants: Batch, Stochastic (SGD), Mini-batch GD." },
    { id: "aiml_05", q: "What is the purpose of a train/validation/test split?", options: ["To create three models", "Train: fit model; Validation: tune hyperparameters/select model; Test: unbiased final performance evaluation", "To reduce training time", "To augment data"], correct: 1, explanation: "Train: the model learns from this. Validation: used during development to tune hyperparameters and select models. Test: used once at the end for unbiased final evaluation." },
    { id: "aiml_06", q: "What is a neural network?", options: ["A brain-inspired data structure", "A computational model of interconnected layers of neurons (nodes) with learnable weights that can approximate complex functions", "A decision tree variant", "A clustering algorithm"], correct: 1, explanation: "Neural networks are layered architectures of interconnected nodes (neurons). Each layer transforms input through weighted connections and activation functions, enabling learning complex patterns." },
    { id: "aiml_07", q: "What is regularization in machine learning?", options: ["Normalizing input features", "Techniques (L1, L2, Dropout) that add a penalty to the loss function to prevent overfitting by discouraging complex models", "Increasing model capacity", "Faster training technique"], correct: 1, explanation: "Regularization adds penalties (L1/Lasso, L2/Ridge) to the loss function to discourage large weights, preventing overfitting. Dropout randomly deactivates neurons during training." },
    { id: "aiml_08", q: "What is the difference between classification and regression?", options: ["No difference", "Classification: predicts a discrete class label; Regression: predicts a continuous numerical value", "Regression predicts categories", "Classification predicts numbers"], correct: 1, explanation: "Classification: output is a discrete category (spam/not-spam, cat/dog). Regression: output is a continuous value (house price, temperature)." },
    { id: "aiml_09", q: "What is a confusion matrix?", options: ["A matrix of model parameters", "A table showing TP, TN, FP, FN counts to evaluate classification model performance", "A feature correlation matrix", "A neural network weight matrix"], correct: 1, explanation: "Confusion matrix: rows are actual classes, columns are predicted classes. Shows True Positives, True Negatives, False Positives, False Negatives — basis for precision, recall, accuracy." },
    { id: "aiml_10", q: "What is transfer learning?", options: ["Moving data between servers", "Using a pre-trained model's learned representations as starting point for a new but related task", "Transferring hyperparameters", "A data augmentation technique"], correct: 1, explanation: "Transfer learning: take a model pre-trained on a large dataset (e.g., ImageNet), fine-tune it on a smaller domain-specific dataset. Enables high performance with limited data." },
    { id: "aiml_11", q: "What is the vanishing gradient problem?", options: ["Memory running out during training", "In deep networks, gradients become extremely small in early layers during backpropagation, preventing effective learning", "Loss function diverging to infinity", "Batch size being too small"], correct: 1, explanation: "Vanishing gradients: in deep networks using sigmoid/tanh, gradients shrink exponentially through layers during backprop, causing early layers to learn very slowly. ReLU and batch norm help." },
    { id: "aiml_12", q: "What is k-means clustering?", options: ["A supervised classification algorithm", "An unsupervised algorithm that partitions data into k clusters by iteratively updating cluster centroids", "A regression algorithm", "A feature selection method"], correct: 1, explanation: "K-means: randomly initialize k centroids, assign each point to the nearest centroid, update centroids as mean of assigned points. Repeat until convergence." },
    { id: "aiml_13", q: "What is backpropagation?", options: ["Forward pass through a network", "The algorithm for computing gradients of the loss w.r.t. network parameters using the chain rule, enabling parameter updates", "A regularization technique", "A data preprocessing step"], correct: 1, explanation: "Backpropagation: computes gradients efficiently by propagating the error backward through the network using the chain rule of calculus, enabling gradient descent updates." },
    { id: "aiml_14", q: "What is the bias-variance tradeoff?", options: ["A data imbalance issue", "The tension between underfitting (high bias) and overfitting (high variance) — both cause poor generalization", "A feature selection problem", "A computational complexity tradeoff"], correct: 1, explanation: "High bias: model too simple, underfits both train and test data. High variance: model too complex, overfits training data. Total error = Bias² + Variance + Irreducible Noise." },
    { id: "aiml_15", q: "What is a random forest?", options: ["A decision tree with random features", "An ensemble method that builds many decision trees on random subsets of data/features and aggregates their predictions", "A clustering algorithm", "A neural network architecture"], correct: 1, explanation: "Random Forest: builds many decision trees, each trained on a bootstrap sample with random feature subsets. Aggregates predictions (majority vote or average) — reduces variance through ensemble diversity." },
    { id: "aiml_16", q: "What is the ROC-AUC metric?", options: ["A regression metric", "Area Under the ROC Curve — measures a classifier's ability to discriminate between classes across all decision thresholds", "Training accuracy metric", "Model complexity measure"], correct: 1, explanation: "ROC curve plots TPR vs FPR at all thresholds. AUC (0 to 1): 0.5 = random classifier, 1.0 = perfect. AUC measures discrimination ability independent of threshold choice." },
    { id: "aiml_17", q: "What is feature engineering?", options: ["Building ML model features", "The process of using domain knowledge to create, transform, or select input features to improve model performance", "Neural network architecture design", "A type of regularization"], correct: 1, explanation: "Feature engineering: creating new features (polynomial features, interaction terms), transforming existing ones (log, scaling), or selecting the most informative features to improve model learning." },
    { id: "aiml_18", q: "What is the softmax function used for?", options: ["Binary classification output", "Converting a vector of raw scores into a probability distribution (used in multi-class classification output layer)", "Feature normalization", "Activation in hidden layers"], correct: 1, explanation: "Softmax converts raw logits to probabilities that sum to 1, making it ideal as the output activation for multi-class classification problems." },
    { id: "aiml_19", q: "What is a hyperparameter?", options: ["A learned model parameter", "A configuration value set before training (learning rate, batch size, epochs, layers) not learned from data", "An input feature", "A type of regularization"], correct: 1, explanation: "Hyperparameters are external configuration settings (learning rate, epochs, network depth, regularization strength) set before training — unlike model parameters (weights) which are learned." },
    { id: "aiml_20", q: "What is data augmentation?", options: ["Collecting more data", "Artificially expanding training data by creating modified versions of existing data (rotation, flipping, noise) to improve generalization", "Feature selection", "Model compression"], correct: 1, explanation: "Data augmentation creates new training samples through transformations (image rotation, cropping, color jitter for images; synonym replacement for NLP), effectively increasing dataset size and diversity." },
  ],

  // ── CN ────────────────────────────────────────────────────────────────────
  cn: [
    { id: "cn_01", q: "What are the 7 layers of the OSI model?", options: ["Physical, Network, Transport, Session, Data Link, Presentation, Application", "Physical, Data Link, Network, Transport, Session, Presentation, Application", "Physical, MAC, IP, TCP, HTTP, Session, Application", "Bit, Frame, Packet, Segment, Data, Port, App"], correct: 1, explanation: "OSI: Physical → Data Link → Network → Transport → Session → Presentation → Application. Mnemonic: 'Please Do Not Throw Sausage Pizza Away'." },
    { id: "cn_02", q: "What is the difference between TCP and UDP?", options: ["No difference", "TCP: reliable, ordered, connection-oriented; UDP: unreliable, connectionless, faster and lower overhead", "UDP is reliable", "TCP is connectionless"], correct: 1, explanation: "TCP: establishes connection (3-way handshake), guarantees delivery, ordering, and error checking. UDP: no connection, no guarantees, low overhead — used for streaming, gaming, DNS." },
    { id: "cn_03", q: "What is the purpose of DNS?", options: ["Encrypt network traffic", "Translate human-readable domain names to IP addresses", "Assign IP addresses dynamically", "Route packets between networks"], correct: 1, explanation: "DNS (Domain Name System) translates domain names (google.com) to IP addresses (142.250.80.46) that computers use to communicate." },
    { id: "cn_04", q: "What is the difference between HTTP and HTTPS?", options: ["No difference", "HTTPS is HTTP with TLS/SSL encryption, providing data confidentiality, integrity, and server authentication", "HTTP is faster than HTTPS", "HTTPS only works on port 80"], correct: 1, explanation: "HTTPS adds TLS (Transport Layer Security) to HTTP, encrypting data in transit. It also verifies the server's identity via certificates, preventing man-in-the-middle attacks." },
    { id: "cn_05", q: "What is an IP address?", options: ["A MAC address", "A unique numerical label assigned to each device on a network used for identification and routing", "A domain name", "A port number"], correct: 1, explanation: "An IP address is a unique identifier for each device on a network. IPv4: 32-bit (e.g., 192.168.1.1). IPv6: 128-bit for a vastly larger address space." },
    { id: "cn_06", q: "What is subnetting?", options: ["Combining multiple networks", "Dividing a larger IP network into smaller sub-networks for better management, security, and efficiency", "Routing between networks", "Assigning MAC addresses"], correct: 1, explanation: "Subnetting divides a network into smaller subnetworks using a subnet mask, improving address allocation, reducing broadcast domains, and enhancing security." },
    { id: "cn_07", q: "What is the purpose of the MAC address?", options: ["To identify a device across the internet", "A hardware address uniquely identifying a network interface card within a local network (Layer 2)", "To assign IP addresses", "To encrypt data"], correct: 1, explanation: "A MAC (Media Access Control) address is a hardware identifier burned into NIC. Used at Layer 2 (Data Link) for local network communication. Not routable across the internet." },
    { id: "cn_08", q: "What is the TCP 3-way handshake?", options: ["SYN → ACK → FIN", "SYN → SYN-ACK → ACK", "ACK → SYN → FIN", "SYN → SYN → ACK"], correct: 1, explanation: "TCP connection establishment: 1) Client sends SYN, 2) Server responds SYN-ACK, 3) Client sends ACK. This synchronizes sequence numbers and establishes the connection." },
    { id: "cn_09", q: "What is a router?", options: ["A device that connects devices within the same LAN", "A network device that forwards data packets between different networks based on IP addresses", "A repeater for network signals", "A device that assigns MAC addresses"], correct: 1, explanation: "A router operates at Layer 3 (Network), forwarding packets between different networks based on IP addresses and routing tables. It connects your LAN to the internet." },
    { id: "cn_10", q: "What is NAT (Network Address Translation)?", options: ["A DNS lookup mechanism", "A method of mapping multiple private IP addresses to one or few public IP addresses", "A routing protocol", "A network encryption method"], correct: 1, explanation: "NAT translates private IP addresses in a LAN to a public IP address for internet communication, conserving IPv4 addresses and providing a layer of security." },
    { id: "cn_11", q: "What is a firewall?", options: ["A network router", "A network security system that monitors and controls incoming/outgoing traffic based on security rules", "A VPN server", "A DNS resolver"], correct: 1, explanation: "A firewall filters network traffic based on predefined rules, blocking unauthorized access while allowing legitimate traffic. Can be hardware, software, or cloud-based." },
    { id: "cn_12", q: "What is the difference between a switch and a hub?", options: ["No difference", "A switch sends frames only to the destination device (Layer 2); a hub broadcasts to all connected devices", "A hub is smarter than a switch", "Switches operate at Layer 1"], correct: 1, explanation: "Hub: Layer 1, broadcasts all data to all ports (inefficient, creates collisions). Switch: Layer 2, uses MAC address table to forward frames only to the correct port." },
    { id: "cn_13", q: "What is latency in networking?", options: ["The amount of data transferred", "The time delay for data to travel from source to destination (one-way) or round-trip (RTT)", "Network bandwidth", "Packet loss rate"], correct: 1, explanation: "Latency = time for data to travel from sender to receiver. Affected by physical distance, medium speed, and processing at intermediate nodes. RTT (round-trip time) includes the return path." },
    { id: "cn_14", q: "What is the purpose of DHCP?", options: ["Domain name resolution", "Dynamically assigning IP addresses to devices on a network", "Encrypting network traffic", "Routing between subnets"], correct: 1, explanation: "DHCP (Dynamic Host Configuration Protocol) automatically assigns IP addresses, subnet masks, default gateways, and DNS server addresses to devices when they join a network." },
    { id: "cn_15", q: "What is the difference between bandwidth and throughput?", options: ["They are the same", "Bandwidth: maximum theoretical data rate of a link; Throughput: actual data rate achieved in practice", "Throughput is always higher than bandwidth", "Bandwidth measures latency"], correct: 1, explanation: "Bandwidth: theoretical maximum capacity of a link (e.g., 1 Gbps). Throughput: actual achieved data transfer rate after accounting for overhead, congestion, and errors." },
    { id: "cn_16", q: "What is the ARP protocol?", options: ["A routing protocol", "Address Resolution Protocol — maps IP addresses to MAC addresses on a local network", "An application-layer protocol", "A VPN protocol"], correct: 1, explanation: "ARP resolves IP addresses to MAC addresses on a local network. When a device knows the IP but not the MAC of a destination, it broadcasts an ARP request." },
    { id: "cn_17", q: "What is a VPN?", options: ["A faster internet connection", "A Virtual Private Network that creates an encrypted tunnel over a public network for secure, private communication", "A type of router", "A DNS server"], correct: 1, explanation: "VPN creates an encrypted tunnel between your device and a VPN server over the public internet, providing privacy, security, and allowing access to private networks remotely." },
    { id: "cn_18", q: "What does TLS/SSL do?", options: ["Speeds up the network", "Provides cryptographic protocols for secure, encrypted communication over the network", "Assigns IP addresses", "Resolves domain names"], correct: 1, explanation: "TLS (Transport Layer Security) provides encryption, integrity, and authentication for network communications. It's the 'S' in HTTPS, protecting data from eavesdropping and tampering." },
    { id: "cn_19", q: "What is a CDN and how does it help?", options: ["A type of router", "A Content Delivery Network — distributes content to servers globally closer to users, reducing latency", "A DNS server cluster", "A firewall system"], correct: 1, explanation: "CDN places copies of static content (images, videos, CSS, JS) on edge servers geographically close to users, reducing latency and offloading traffic from origin servers." },
    { id: "cn_20", q: "What is packet switching?", options: ["Dedicated circuit for each connection", "Breaking data into packets that are independently routed through the network and reassembled at the destination", "Broadcasting data to all devices", "A wireless communication protocol"], correct: 1, explanation: "Packet switching (used by the internet): data is broken into packets, each routed independently through the network, potentially taking different paths. More efficient than circuit switching." },
  ],

  // ── OOP ───────────────────────────────────────────────────────────────────
  oop: [
    { id: "oop_01", q: "What are the four pillars of OOP?", options: ["Abstraction, Encapsulation, Inheritance, Polymorphism", "Classes, Objects, Methods, Attributes", "Public, Private, Protected, Static", "Loops, Conditionals, Functions, Classes"], correct: 0, explanation: "The four OOP pillars: Encapsulation (bundling data and methods), Abstraction (hiding complexity), Inheritance (deriving from parent classes), Polymorphism (one interface, many implementations)." },
    { id: "oop_02", q: "What is encapsulation?", options: ["Creating multiple instances of a class", "Bundling data (attributes) and methods into a class, restricting direct access to internal state", "Inheriting from multiple classes", "Overloading methods"], correct: 1, explanation: "Encapsulation bundles data and behavior into a class and controls access through access modifiers (private, protected, public), hiding internal implementation details." },
    { id: "oop_03", q: "What is inheritance?", options: ["Creating copies of objects", "A mechanism where a class (child) derives properties and behavior from another class (parent)", "Overloading operators", "Bundling data and methods"], correct: 1, explanation: "Inheritance allows a child class to inherit attributes and methods from a parent class, enabling code reuse and establishing an 'is-a' relationship." },
    { id: "oop_04", q: "What is polymorphism?", options: ["Having multiple constructors", "The ability for the same interface/method to behave differently based on the object type", "Creating multiple classes", "Having private and public methods"], correct: 1, explanation: "Polymorphism: the same method name behaves differently based on the object calling it. Compile-time (method overloading) and runtime (method overriding through inheritance)." },
    { id: "oop_05", q: "What is abstraction?", options: ["Making all methods public", "Hiding complex implementation details and showing only the essential features needed for interaction", "Copying one class to another", "Making attributes private"], correct: 1, explanation: "Abstraction focuses on what an object does rather than how it does it. Abstract classes and interfaces define contracts without implementation details." },
    { id: "oop_06", q: "What is method overriding?", options: ["Having multiple methods with the same name but different parameters in the same class", "Providing a new implementation of a parent class method in a child class with the same signature", "Creating static methods", "Overloading operators"], correct: 1, explanation: "Method overriding: child class provides a specific implementation for a method already defined in the parent class with the same name, parameters, and return type. Enables runtime polymorphism." },
    { id: "oop_07", q: "What is method overloading?", options: ["Redefining a method in a subclass", "Multiple methods in the same class with the same name but different parameter lists", "Making a method static", "Overriding a parent method"], correct: 1, explanation: "Method overloading: multiple methods in the same class with the same name but different parameter types or counts. Resolved at compile time (static polymorphism)." },
    { id: "oop_08", q: "What is an abstract class?", options: ["A class with no methods", "A class that cannot be instantiated and may contain abstract (unimplemented) methods to be implemented by subclasses", "A class with only private members", "A class that cannot be inherited"], correct: 1, explanation: "An abstract class defines a common template — it can have implemented methods and abstract (no-body) methods that subclasses must implement. Can't be directly instantiated." },
    { id: "oop_09", q: "What is an interface?", options: ["A UI component", "A contract defining method signatures that implementing classes must provide, with no implementation", "A class with only static methods", "An abstract class with one method"], correct: 1, explanation: "An interface defines a contract (set of method signatures) that any implementing class must fulfill. It achieves full abstraction and allows multiple 'inheritance' of behavior." },
    { id: "oop_10", q: "What is the difference between an abstract class and an interface?", options: ["No difference", "Abstract class: can have implementations, single inheritance; Interface: only signatures (traditionally), multiple implementation supported", "Interface has implementations", "Abstract class can't have any methods"], correct: 1, explanation: "Abstract class: can have implemented methods, constructor, state — supports single inheritance. Interface: traditionally only method signatures (Java 8+ allows default methods) — a class can implement multiple interfaces." },
    { id: "oop_11", q: "What is a constructor?", options: ["A method that destroys an object", "A special method called when an object is created, used to initialize the object's state", "A static method of a class", "A method that copies an object"], correct: 1, explanation: "A constructor is a special method with the same name as the class, called automatically when an object is instantiated, used to initialize its attributes." },
    { id: "oop_12", q: "What is the 'this' keyword?", options: ["A reference to the parent class", "A reference to the current object instance within a class method", "A static class reference", "A reference to the base class"], correct: 1, explanation: "'this' refers to the current object instance, used to access instance variables/methods and distinguish between class fields and parameters with the same name." },
  ],

  // ── WEB DEV ─────────────────────────────────────────────────────────────
  webdev: [
    {
      id: "webdev_01",
      q: "What does semantic HTML mean?",
      options: [
        "Using tags that convey meaning about the content rather than just presentation",
        "Writing HTML code strictly using CSS stylesheets",
        "Using only <div> and <span> elements for universal styling",
        "Converting HTML elements into XML tags automatically"
      ],
      correct: 0,
      explanation: "Semantic HTML uses elements like <article>, <nav>, <header>, and <main> to clearly describe their meaning to both the browser and developer, improving accessibility and SEO."
    },
    {
      id: "webdev_02",
      q: "In the CSS box model, which property creates space outside the border of an element?",
      options: ["Padding", "Margin", "Border-spacing", "Outline"],
      correct: 1,
      explanation: "Margin provides clearance around the outside of an element's border, separating it from adjacent elements."
    },
    {
      id: "webdev_03",
      q: "What is the primary difference between CSS Flexbox and CSS Grid?",
      options: [
        "Flexbox is two-dimensional (rows & columns), while Grid is one-dimensional",
        "Flexbox is one-dimensional (row or column), while Grid is two-dimensional (rows & columns)",
        "Flexbox works only on inline elements, while Grid works only on block elements",
        "Flexbox is deprecated in modern CSS specifications"
      ],
      correct: 1,
      explanation: "Flexbox is designed for one-dimensional layouts along a single axis (row or column), whereas CSS Grid is designed for complex two-dimensional layouts across rows and columns simultaneously."
    },
    {
      id: "webdev_04",
      q: "What is a closure in JavaScript?",
      options: [
        "A function bundled with references to its surrounding lexical state (lexical environment)",
        "A callback function that automatically executes when the page unloads",
        "A method to terminate an asynchronous Promise immediately",
        "A loop construct that prevents variable mutation"
      ],
      correct: 0,
      explanation: "A closure gives a function access to an outer function's scope from an inner function, persisting access even after the outer function has finished executing."
    },
    {
      id: "webdev_05",
      q: "In the JavaScript Event Loop, which queue takes precedence for execution after the current call stack clears?",
      options: ["Task/Macrotask Queue", "Microtask Queue (Promises, queueMicrotask)", "Animation Frame Queue", "Timer Queue"],
      correct: 1,
      explanation: "Microtasks (e.g., Promise callbacks, MutationObserver) are processed immediately after the call stack empties and before the event loop pulls the next macrotask (setTimeout, setInterval)."
    },
    {
      id: "webdev_06",
      q: "What is the purpose of the Virtual DOM in React?",
      options: [
        "To bypass browser security restrictions for cross-origin iframes",
        "To compute minimal real DOM mutations through a lightweight memory diffing algorithm",
        "To compile JSX directly into native C++ machine code",
        "To manage server-side database connections inside React components"
      ],
      correct: 1,
      explanation: "React maintains a lightweight in-memory representation of the DOM. When state changes, it diffs the Virtual DOM against the previous version (reconciliation) and batches updates to minimize costly real DOM operations."
    },
    {
      id: "webdev_07",
      q: "Why should you return a cleanup function from a React useEffect hook?",
      options: [
        "To reset the component's state to its initial value before unmounting",
        "To clean up timers, subscriptions, or event listeners to prevent memory leaks",
        "To force a synchronous re-render before the next browser paint",
        "To cancel pending HTTP requests sent by the browser window"
      ],
      correct: 1,
      explanation: "Returning a function from useEffect executes when the component unmounts or before re-running the effect on dependency change, allowing cleanup of event listeners, intervals, and open sockets."
    },
    {
      id: "webdev_08",
      q: "What mechanism causes a CORS (Cross-Origin Resource Sharing) error in browsers?",
      options: [
        "The server rejecting requests due to high CPU load",
        "The browser's Same-Origin Policy blocking cross-origin responses lacking valid access headers",
        "An invalid TLS certificate on the client machine",
        "An expired HTTP session cookie sent from localhost"
      ],
      correct: 1,
      explanation: "Browsers enforce the Same-Origin Policy for security. When a web client requests resources from a different origin, the server must supply appropriate Access-Control-Allow-Origin headers or the browser blocks the response."
    },
    {
      id: "webdev_09",
      q: "How does localStorage differ from sessionStorage in web browsers?",
      options: [
        "localStorage data persists until explicitly cleared, while sessionStorage is cleared when the tab closes",
        "localStorage is stored on the server, while sessionStorage is stored on the client",
        "localStorage capacity is limited to 4KB, while sessionStorage allows up to 50MB",
        "sessionStorage encrypts all stored keys with AES-256 automatically"
      ],
      correct: 0,
      explanation: "localStorage persists data across browser sessions and tab restarts until programmatically deleted or cleared by the user. sessionStorage data survives page reloads but is wiped as soon as the tab or browser window is closed."
    },
    {
      id: "webdev_10",
      q: "What is the Critical Rendering Path in web performance?",
      options: [
        "The sequence of steps a browser takes to convert HTML, CSS, and JS into actual screen pixels",
        "The routing path an HTTP packet traverses across DNS servers",
        "The build pipeline used by bundlers like Vite and Webpack to transpile code",
        "The encryption handshake route between client and reverse proxy"
      ],
      correct: 0,
      explanation: "The Critical Rendering Path encompasses DOM tree construction, CSSOM creation, Render Tree synthesis, Layout calculation (reflow), and Painting pixels onto the screen."
    },
    {
      id: "webdev_11",
      q: "What is event bubbling in JavaScript?",
      options: [
        "An event traveling down from the document root to the target element",
        "An event propagating upwards through the DOM hierarchy from the target element to ancestor elements",
        "An infinite loop caused by recursive event listeners",
        "The browser creating multiple background threads to process clicks"
      ],
      correct: 1,
      explanation: "During event bubbling, once an event fires on a target element, it bubbles upwards through its parent and ancestor elements up to the document root unless event.stopPropagation() is called."
    },
    {
      id: "webdev_12",
      q: "What is the purpose of HTTP 'SameSite' attribute on cookies?",
      options: [
        "To prevent cookies from being sent in cross-site requests, mitigating CSRF attacks",
        "To restrict cookies strictly to HTTPS connections",
        "To compress cookie payloads before transmitting over HTTP/2",
        "To automatically synchronize cookies across multiple subdomains"
      ],
      correct: 0,
      explanation: "The SameSite cookie attribute (Strict, Lax, None) controls whether cookies are sent with cross-site requests, providing robust first-line protection against Cross-Site Request Forgery (CSRF)."
    }
  ],

  // ── JAVA ─────────────────────────────────────────────────────────────────
  java: [
    {
      id: "java_01",
      q: "Where are objects dynamically allocated in the Java Virtual Machine (JVM)?",
      options: ["Stack Memory", "Heap Memory", "Method Area / Metaspace", "Program Counter (PC) Register"],
      correct: 1,
      explanation: "All Java class instances and arrays are allocated on the Heap. Stack memory only holds primitive local variables and references pointing to heap objects."
    },
    {
      id: "java_02",
      q: "What is the difference between '==' and '.equals()' when comparing objects in Java?",
      options: [
        "'==' compares memory reference addresses, while '.equals()' tests logical equality (if overridden)",
        "'==' compares object contents, while '.equals()' compares memory locations",
        "There is no difference; both perform deep equality checks",
        "'.equals()' only works on primitive types, while '==' is for reference types"
      ],
      correct: 0,
      explanation: "'==' checks reference identity (whether both variables point to the exact same memory address), whereas '.equals()' can be overridden to compare field-level semantic equality (as in String and Integer)."
    },
    {
      id: "java_03",
      q: "How does a standard java.util.HashMap resolve hash collisions internally in Java 8+?",
      options: [
        "Open addressing with quadratic probing",
        "Separate chaining using linked lists that convert to balanced red-black trees when a bucket exceeds 8 nodes",
        "Overwriting the previous entry with the newest value",
        "Resizing the entire array immediately upon any collision"
      ],
      correct: 1,
      explanation: "Java 8 uses separate chaining: buckets start as linked lists, and if a bucket reaches 8 elements (TREEIFY_THRESHOLD) and table capacity >= 64, it transforms into a red-black tree (TreeNode) to guarantee O(log n) worst-case performance."
    },
    {
      id: "java_04",
      q: "Which keyword in Java prevents a class from being inherited or a method from being overridden?",
      options: ["static", "abstract", "final", "sealed"],
      correct: 2,
      explanation: "The 'final' keyword on a class prevents subclassing (e.g., java.lang.String is final), and on a method prevents child classes from overriding it."
    },
    {
      id: "java_05",
      q: "What is the difference between Checked and Unchecked exceptions in Java?",
      options: [
        "Checked exceptions inherit from RuntimeException and are optional to handle",
        "Checked exceptions inherit from Exception (excluding RuntimeException) and must be caught or declared with 'throws'",
        "Unchecked exceptions crash the JVM immediately, while Checked exceptions never crash",
        "Checked exceptions only occur at compile-time during syntax validation"
      ],
      correct: 1,
      explanation: "Checked exceptions (IOException, SQLException) are verified at compile time and require handling or declaring in the method signature. Unchecked exceptions (subclasses of RuntimeException) do not require mandatory handling."
    },
    {
      id: "java_06",
      q: "Why are String objects immutable in Java?",
      options: [
        "For security, thread-safety, caching hashcodes, and String Constant Pool optimization",
        "Because Java does not support pointers or dynamic memory modification",
        "To prevent Garbage Collection from sweeping unused character arrays",
        "Because modern 64-bit operating systems enforce read-only strings"
      ],
      correct: 0,
      explanation: "Immutability allows safe sharing across multiple threads without synchronization, enables String Pool memory reuse, guarantees stable hashCodes for Map keys, and safeguards security parameters like file paths and network connections."
    },
    {
      id: "java_07",
      q: "What does the 'volatile' keyword guarantee in Java multi-threading?",
      options: [
        "Mutual exclusion and atomic block execution like synchronized",
        "Visibility of variable updates across threads (reads/writes go directly to main memory) and prevents instruction reordering",
        "Automatic locking of the surrounding method until thread completion",
        "Thread termination if the variable value changes"
      ],
      correct: 1,
      explanation: "Volatile ensures that writes to a variable are immediately visible to all other threads by bypassing CPU thread caches, and prevents compiler instruction reordering (happens-before relationship), but does NOT guarantee atomicity for compound operations like count++."
    },
    {
      id: "java_08",
      q: "In Java 8+, how can an interface provide a concrete method implementation?",
      options: [
        "Interfaces cannot contain method implementations under any circumstances",
        "Using the 'default' or 'static' modifier keywords",
        "By declaring the method private and abstract",
        "By implementing an abstract class inside the interface body"
      ],
      correct: 1,
      explanation: "Java 8 introduced default and static methods in interfaces, allowing API designers to add new capabilities to existing interfaces without breaking backwards compatibility with existing implementing classes."
    },
    {
      id: "java_09",
      q: "What is the purpose of the Java Garbage Collector (GC)?",
      options: [
        "To terminate background daemon threads that exceed CPU quotas",
        "To automatically reclaim memory occupied by objects that are no longer reachable by any active thread",
        "To compress compiled .class files into executable bytecode archives",
        "To defragment CPU cache lines during context switches"
      ],
      correct: 1,
      explanation: "Java Garbage Collection automatically identifies and deallocates memory occupied by unreachable heap objects (via mark-and-sweep or generational algorithms), eliminating manual free() operations and memory leaks."
    },
    {
      id: "java_10",
      q: "What is Inversion of Control (IoC) in the Spring Framework?",
      options: [
        "Reversing the flow of HTTP request routing in controllers",
        "Transferring the control of object creation and dependency management from the program code to the Spring container",
        "Allowing child classes to override private parent properties",
        "Compiling Java code backwards into C++ source files"
      ],
      correct: 1,
      explanation: "IoC is a software design principle where the control of object instantiation, configuration, and lifecycle is inverted: instead of classes manually creating their dependencies using 'new', the framework container injects them."
    },
    {
      id: "java_11",
      q: "What is Type Erasure in Java Generics?",
      options: [
        "The JVM enforcing strict runtime casting on all object types",
        "The compiler replacing generic type parameters with their bounds (or Object) during compilation, omitting type args in bytecode",
        "Deleting unused variables during code compilation to save disk space",
        "Converting primitive types to their wrapper classes at runtime"
      ],
      correct: 1,
      explanation: "Java Generics use Type Erasure for backwards compatibility: the compiler checks type safety during compilation and then strips out generic type arguments, replacing them with raw types and inserting explicit casts where needed."
    },
    {
      id: "java_12",
      q: "What is the difference between ArrayList and LinkedList in Java?",
      options: [
        "ArrayList provides O(1) random access via contiguous array indexing, while LinkedList offers O(1) node insertion/deletion once the position is located",
        "ArrayList is synchronized and thread-safe, while LinkedList is not",
        "LinkedList requires less memory overhead per element than ArrayList",
        "ArrayList cannot store null values, whereas LinkedList can"
      ],
      correct: 0,
      explanation: "ArrayList is backed by a dynamic resizing array providing O(1) indexed lookup. LinkedList is a doubly-linked list with O(n) indexed lookup, but O(1) head/tail insertions and no continuous resizing overhead."
    }
  ],

  // ── PYTHON ───────────────────────────────────────────────────────────────
  python: [
    {
      id: "python_01",
      q: "What is the Global Interpreter Lock (GIL) in CPython?",
      options: [
        "A mutex that prevents multiple native OS threads from executing Python bytecodes concurrently in a single process",
        "A security sandbox preventing scripts from accessing disk files",
        "A compiler optimization tool that speeds up mathematical loops",
        "A deadlock detection algorithm built into Python's threading library"
      ],
      correct: 0,
      explanation: "The GIL is a mutex in CPython that ensures only one native thread runs Python bytecode at a time, protecting CPython memory management and reference counts from race conditions, but limiting multi-core CPU bound performance in single-process multithreading."
    },
    {
      id: "python_02",
      q: "What is the primary difference between a Python list and a tuple?",
      options: [
        "Lists are mutable and can be modified after creation, while tuples are immutable",
        "Tuples can hold heterogenous elements, while lists only accept homogenous types",
        "Lists use parenthesis (), while tuples use square brackets []",
        "Tuples are stored on disk, while lists reside in RAM"
      ],
      correct: 0,
      explanation: "Lists are mutable (elements can be added, deleted, or reassigned in-place), whereas tuples are immutable, memory-efficient, hashable (making them eligible as dictionary keys), and faster to instantiate."
    },
    {
      id: "python_03",
      q: "How does Python handle memory management and object deallocation?",
      options: [
        "Purely manual memory allocation using malloc and free pointers",
        "Reference counting as the primary mechanism, supplemented by a cyclic garbage collector to detect reference cycles",
        "A generational mark-sweep engine with no reference counters",
        "Delegating memory management completely to the underlying OS kernel"
      ],
      correct: 1,
      explanation: "Python increments and decrements reference counters for every object. When a reference count drops to zero, memory is freed immediately. A cyclic garbage collector periodically tracks and frees circular reference structures that reference counting cannot clear."
    },
    {
      id: "python_04",
      q: "What does the 'yield' keyword do in a Python function?",
      options: [
        "Terminates the function and returns an exit code to the operating system",
        "Turns the function into a generator, pausing execution and returning a value to the caller while preserving local state",
        "Relinquishes CPU execution time to other threads in the OS scheduler",
        "Throws an unhandled GeneratorExit exception"
      ],
      correct: 1,
      explanation: "'yield' produces a value from a generator function and freezes the function's execution frame. The next call to next() resumes execution immediately after the yield statement, enabling lazy streaming evaluation."
    },
    {
      id: "python_05",
      q: "What is the difference between 'is' and '==' in Python?",
      options: [
        "'is' checks identity (same memory address via id()), while '==' checks equality of values",
        "'is' compares string values, while '==' compares numeric values",
        "'is' is used for variable assignment, while '==' is comparison",
        "They are completely interchangeable syntactical aliases"
      ],
      correct: 0,
      explanation: "'is' checks whether two variables refer to the identical object in memory (id(a) == id(b)), while '==' invokes the __eq__() dunder method to test whether the values are logically equal."
    },
    {
      id: "python_06",
      q: "What is a Python decorator?",
      options: [
        "A graphical styling widget in Tkinter",
        "A function that accepts another function as an argument, extends or alters its behavior, and returns a function",
        "A syntax sugar for declaring private class attributes",
        "A background daemon thread running in parallel with scripts"
      ],
      correct: 1,
      explanation: "Decorators are callable objects that wrap around another function or method, executing pre- or post-processing logic (such as authentication, timing, logging, or caching) without altering the target function's code directly."
    },
    {
      id: "python_07",
      q: "What are *args and **kwargs in Python function definitions?",
      options: [
        "*args accepts arbitrary positional arguments as a tuple; **kwargs accepts arbitrary keyword arguments as a dictionary",
        "*args accepts keyword arguments; **kwargs accepts positional pointers",
        "*args indicates required arguments; **kwargs indicates optional arguments",
        "*args is for numeric values; **kwargs is for strings"
      ],
      correct: 0,
      explanation: "*args collects excess positional parameters passed to a function into a tuple, while **kwargs collects extra keyword/named parameters into a key-value dictionary."
    },
    {
      id: "python_08",
      q: "What happens when using the 'with' statement in Python?",
      options: [
        "It invokes a Context Manager, calling __enter__() upon entering the block and guaranteed __exit__() when leaving",
        "It runs the enclosed block asynchronously in a separate sub-process",
        "It imports all functions from the specified module into global namespace",
        "It suppresses all runtime exceptions inside the block silently"
      ],
      correct: 0,
      explanation: "The 'with' statement simplifies resource management (file streams, locks, database connections) by invoking a context manager's __enter__() and ensuring cleanup via __exit__() even if exceptions occur."
    },
    {
      id: "python_09",
      q: "What is a list comprehension in Python?",
      options: [
        "A concise, readable syntax for creating new lists based on existing iterables: [expr for item in iterable if cond]",
        "A built-in diagnostic profiler that monitors list memory consumption",
        "A compression algorithm reducing list size on disk",
        "A type hinting system for homogeneous arrays"
      ],
      correct: 0,
      explanation: "List comprehensions offer a compact, expressive syntax for mapping and filtering iterable elements into a new list, often running faster than manual for-loops due to C-level bytecode optimization."
    },
    {
      id: "python_010",
      q: "What is the difference between __init__ and __new__ in Python classes?",
      options: [
        "__new__ is the constructor that creates and returns the new instance; __init__ is the initializer that configures attributes",
        "__init__ allocates memory, while __new__ runs garbage collection",
        "__new__ is used only for subclassing, while __init__ is for parent classes",
        "There is no difference; __new__ is an older synonym for __init__"
      ],
      correct: 0,
      explanation: "__new__ is a static method that constructs and returns the fresh instance object, whereas __init__ initializes the already-created instance with state attributes."
    },
    {
      id: "python_011",
      q: "How does Python handle pass-by-value vs pass-by-reference?",
      options: [
        "Python is strictly pass-by-value for all types",
        "Python uses 'call-by-object-reference' (or pass-by-assignment): object references are passed by value",
        "Python passes primitives by value and classes by pointers",
        "Python uses pass-by-name like ALGOL"
      ],
      correct: 1,
      explanation: "In Python, arguments are passed by assignment: the function receives a copy of the object reference. Mutating a mutable object (like a list) modifies the original, but reassigning the variable creates a local reference."
    },
    {
      id: "python_012",
      q: "What is asyncio in Python primarily designed for?",
      options: [
        "Writing single-threaded concurrent code using async/await syntax, tailored for I/O-bound operations",
        "Parallelizing heavy CPU matrix multiplications across all available CPU cores",
        "Replacing the operating system's kernel scheduler",
        "Automating machine learning model training on GPUs"
      ],
      correct: 0,
      explanation: "asyncio uses an event loop with coroutines to achieve cooperative multitasking, making it exceptionally fast and scalable for concurrent network sockets and I/O-bound workloads without multi-threading overhead."
    }
  ],

  // ── CLOUD COMPUTING ──────────────────────────────────────────────────────
  cloud: [
    {
      id: "cloud_01",
      q: "What are the three primary cloud service models according to NIST?",
      options: [
        "IaaS (Infrastructure as a Service), PaaS (Platform as a Service), SaaS (Software as a Service)",
        "Public, Private, and Hybrid Cloud",
        "Compute, Storage, and Networking",
        "Virtualization, Containerization, and Serverless"
      ],
      correct: 0,
      explanation: "The core NIST service models are IaaS (raw virtual machines, storage, networks), PaaS (managed application runtimes and databases), and SaaS (ready-to-use end-user software applications over the internet)."
    },
    {
      id: "cloud_02",
      q: "What is the primary difference between horizontal scaling and vertical scaling?",
      options: [
        "Horizontal scaling adds more machine nodes (scale out); vertical scaling increases CPU/RAM on existing machines (scale up)",
        "Horizontal scaling upgrades hardware, while vertical scaling distributes network cables",
        "Vertical scaling provides higher redundancy than horizontal scaling",
        "Horizontal scaling is strictly for databases; vertical scaling is strictly for web servers"
      ],
      correct: 0,
      explanation: "Horizontal scaling (scaling out) adds more server instances to distribute load, providing high availability. Vertical scaling (scaling up) increases the hardware capacity (CPU, memory, storage) of a single server, which hits physical limits."
    },
    {
      id: "cloud_03",
      q: "What defines Serverless computing (such as AWS Lambda or Google Cloud Functions)?",
      options: [
        "Applications execute with zero physical servers existing anywhere in the world",
        "Cloud providers dynamically manage server provisioning, patching, and scaling; users only pay for execution time",
        "Servers run permanently without operating systems",
        "Applications that operate solely client-side inside user web browsers"
      ],
      correct: 1,
      explanation: "In Serverless computing, the cloud provider manages infrastructure provisioning, scaling, and maintenance. Applications run in ephemeral, event-triggered containers, and users are billed strictly for active CPU time and request count."
    },
    {
      id: "cloud_04",
      q: "What is the difference between a Container (e.g. Docker) and a Virtual Machine (VM)?",
      options: [
        "Containers share the host operating system kernel and are lightweight; VMs run a full guest OS on a hypervisor",
        "VMs share the host kernel, while containers include their own virtual hardware BIOS",
        "Containers can only run on Linux, while VMs run on any operating system",
        "VMs spin up in milliseconds, while containers require minutes to boot"
      ],
      correct: 0,
      explanation: "VMs virtualize hardware via a hypervisor (Type 1 or 2) and execute a complete guest OS with high overhead. Containers package app dependencies and share the underlying host OS kernel, booting in seconds with minimal footprint."
    },
    {
      id: "cloud_05",
      q: "In Kubernetes, what is the smallest deployable computing unit?",
      options: ["Cluster", "Node", "Pod", "Deployment"],
      correct: 2,
      explanation: "A Pod represents the smallest basic unit of deployment in Kubernetes. A Pod encapsulates one or more co-located containers, shared storage volumes, and a single IP address."
    },
    {
      id: "cloud_06",
      q: "What is an AWS Virtual Private Cloud (VPC)?",
      options: [
        "A logically isolated virtual network dedicated to an AWS account, resembling a traditional corporate data center",
        "A private physical server rack rented exclusively to one customer",
        "An encrypted file storage drive mounted across multiple availability zones",
        "A global content delivery network for static assets"
      ],
      correct: 0,
      explanation: "A VPC provides a logically isolated private network within AWS where users can define subnets, configure route tables, internet gateways, and security groups to control network traffic."
    },
    {
      id: "cloud_07",
      q: "What is Infrastructure as Code (IaC) and what tool is widely used for it?",
      options: [
        "Writing operating system kernels in C++; GCC",
        "Managing and provisioning cloud resources via machine-readable configuration files; Terraform / CloudFormation",
        "Compiling backend code directly onto bare-metal chips; Jenkins",
        "Storing source code repositories inside cloud object stores; GitHub"
      ],
      correct: 1,
      explanation: "IaC enables declarative or imperative definition and versioning of cloud infrastructure using code (e.g., Terraform HCL, AWS CloudFormation, Pulumi), ensuring reproducible and automated deployments."
    },
    {
      id: "cloud_08",
      q: "What is the difference between RTO (Recovery Time Objective) and RPO (Recovery Point Objective)?",
      options: [
        "RTO is the acceptable duration of system downtime; RPO is the acceptable maximum volume of data loss measured in time",
        "RTO measures financial loss; RPO measures employee downtime",
        "RTO is for database backups; RPO is for load balancer failovers",
        "RPO must always equal zero in any compliant cloud architecture"
      ],
      correct: 0,
      explanation: "RTO defines how quickly services must be restored after a disaster. RPO defines the maximum tolerable age of data lost due to a disaster (e.g., losing at most 15 minutes of transactional data)."
    },
    {
      id: "cloud_09",
      q: "What does the Principle of Least Privilege mandate in cloud IAM (Identity & Access Management)?",
      options: [
        "Granting users and services only the minimum permissions required to perform their specific tasks",
        "Restricting cloud console access to root administrators only",
        "Limiting the number of IAM users that can be created in an account to ten",
        "Requiring all IAM passwords to be changed every 24 hours"
      ],
      correct: 0,
      explanation: "The Principle of Least Privilege states that identities (users, groups, roles, services) must only be granted the minimum permissions necessary to complete their duties, mitigating the blast radius of compromised credentials."
    },
    {
      id: "cloud_10",
      q: "What is an Application Load Balancer (ALB) vs a Network Load Balancer (NLB)?",
      options: [
        "ALB operates at Layer 7 (HTTP/HTTPS) with path-based routing; NLB operates at Layer 4 (TCP/UDP) with ultra-high throughput and low latency",
        "ALB routes raw IP packets; NLB only handles WebSocket handshakes",
        "ALB is hardware-based, whereas NLB is completely software-defined",
        "NLB can inspect HTTP headers and cookies, while ALB cannot"
      ],
      correct: 0,
      explanation: "ALB inspects Layer 7 application traffic, supporting host-based and path-based routing, SSL termination, and header manipulation. NLB functions at Layer 4, capable of handling millions of requests per second with microsecond latency."
    },
    {
      id: "cloud_11",
      q: "What is an AWS S3 Glacier storage tier primarily designed for?",
      options: [
        "High-performance low-latency web hosting",
        "Long-term data archiving with infrequent access and lower storage cost",
        "Real-time transactional database logging",
        "Streaming 4K video directly to client browsers"
      ],
      correct: 1,
      explanation: "AWS S3 Glacier and Glacier Deep Archive provide extremely inexpensive, durable object storage optimized for regulatory compliance and data archiving where retrieval times range from minutes to several hours."
    },
    {
      id: "cloud_12",
      q: "What is Auto-Scaling in cloud architecture?",
      options: [
        "Automatically resizing browser viewports for mobile devices",
        "Dynamically adjusting the count of active compute instances based on live metrics like CPU usage or request count",
        "Increasing subscription billing rates automatically when monthly limits are hit",
        "Rebooting cloud servers periodically to clear cache"
      ],
      correct: 1,
      explanation: "Auto-Scaling monitors application demand and automatically adds instances (scale out) during traffic surges or removes unneeded instances (scale in) during dips to optimize costs and uphold service level agreements."
    }
  ],

  // ── CYBERSECURITY ────────────────────────────────────────────────────────
  cybersecurity: [
    {
      id: "cyber_01",
      q: "What are the three pillars of the foundational CIA Triad in information security?",
      options: [
        "Confidentiality, Integrity, and Availability",
        "Cryptography, Identification, and Authentication",
        "Certificates, Inspection, and Authorization",
        "Compliance, Incident response, and Auditing"
      ],
      correct: 0,
      explanation: "The CIA Triad constitutes the core model of security: Confidentiality (data secrecy), Integrity (preventing unauthorized alteration), and Availability (ensuring authorized users have timely access)."
    },
    {
      id: "cyber_02",
      q: "What is the difference between Symmetric and Asymmetric encryption?",
      options: [
        "Symmetric uses one shared secret key for encryption and decryption; Asymmetric uses a mathematically linked public and private key pair",
        "Symmetric uses a public key; Asymmetric uses a private key only",
        "Symmetric encryption is only used on disk drives; Asymmetric is only for internet emails",
        "Asymmetric encryption is significantly faster than symmetric encryption"
      ],
      correct: 0,
      explanation: "Symmetric algorithms (AES) use the same key for encryption and decryption, offering high speed. Asymmetric algorithms (RSA, ECC) use a public key for encryption and a private key for decryption, solving key-distribution problems."
    },
    {
      id: "cyber_03",
      q: "Why is cryptographic hashing considered a one-way function?",
      options: [
        "Because it is computationally infeasible to reconstruct the original input from the output digest",
        "Because hash algorithms erase the input memory buffer immediately after execution",
        "Because it requires an asymmetric private key to be reversed",
        "Because the output hash length is always longer than the input string"
      ],
      correct: 0,
      explanation: "Cryptographic hash functions (SHA-256) map arbitrary input to a fixed-size digest deterministically, but mathematical properties make it computationally impossible to invert the digest back to original plaintext."
    },
    {
      id: "cyber_04",
      q: "What is a SQL Injection (SQLi) attack and how is it most effectively prevented?",
      options: [
        "Injecting malicious SQL code into input fields; prevented by Parameterized Queries / Prepared Statements",
        "Flooding database ports with UDP traffic; prevented by DDoS rate limits",
        "Decrypting database credentials using rainbow tables; prevented by password complexity",
        "Modifying database schema tables directly via root terminal; prevented by firewall rules"
      ],
      correct: 0,
      explanation: "SQLi happens when untrusted user input is directly concatenated into SQL query strings. Prepared statements separate SQL query code from user data parameters, ensuring input is never executed as commands."
    },
    {
      id: "cyber_05",
      q: "What is Cross-Site Scripting (XSS)?",
      options: [
        "An attacker injecting malicious client-side scripts into web pages viewed by other users",
        "Intercepting network packets between client routers and DNS servers",
        "Forging requests using an authenticated user's session credentials",
        "Cracking password hashes using GPU brute force"
      ],
      correct: 0,
      explanation: "XSS occurs when web applications include unvalidated or unescaped user data in output HTML, causing victim browsers to execute attacker-controlled scripts that can steal session tokens or log keystrokes."
    },
    {
      id: "cyber_06",
      q: "What is Cross-Site Request Forgery (CSRF)?",
      options: [
        "Tricking an authenticated user's browser into sending unauthorized commands to a trusted web application",
        "Infiltrating a web server through an open SSH port",
        "Injecting malicious iframe overlays onto bank login portals",
        "Intercepting plain HTTP traffic on a public Wi-Fi network"
      ],
      correct: 0,
      explanation: "CSRF exploits the browser's automatic inclusion of session cookies with cross-site requests, tricking an authenticated victim into unknowingly triggering state-changing actions (e.g. money transfer, password change)."
    },
    {
      id: "cyber_07",
      q: "What purpose does a 'Salt' serve when storing password hashes?",
      options: [
        "It appends a unique random string to each password before hashing, defeating precomputed Rainbow Table attacks",
        "It encrypts the hash using AES-GCM before saving to database disks",
        "It compresses passwords so they fit into 32-character database columns",
        "It forces users to periodically change passwords after 90 days"
      ],
      correct: 0,
      explanation: "A salt ensures that even if two users choose identical passwords, their resulting hashes are completely different, nullifying precomputed rainbow tables and requiring attackers to crack each password individually."
    },
    {
      id: "cyber_08",
      q: "What does the TLS/SSL handshake establish between client and server?",
      options: [
        "Authenticates the server identity via digital certificates and negotiates a shared symmetric session key for encrypted communication",
        "Verifies that the client IP address is not on a global blacklist",
        "Performs a SQL database migration before loading the web application",
        "Downloads browser extensions required for secure rendering"
      ],
      correct: 0,
      explanation: "The TLS handshake validates the server's certificate against trusted Certificate Authorities (CAs), uses asymmetric cryptography (like ECDHE) to agree on a shared symmetric session key, and enables encrypted symmetric traffic."
    },
    {
      id: "cyber_09",
      q: "What is a Man-in-the-Middle (MitM) attack?",
      options: [
        "An attacker secretly intercepting and potentially altering communications between two parties who believe they are communicating directly",
        "An insider employee tampering with database audit logs",
        "A physical break-in into an enterprise server room",
        "A virus that replicates across USB thumb drives"
      ],
      correct: 0,
      explanation: "In a MitM attack, the perpetrator positions themselves between client and server (e.g., via ARP spoofing or rogue Wi-Fi), intercepting, eavesdropping on, or tampering with sensitive transmitted data."
    },
    {
      id: "cyber_10",
      q: "What is the core premise of the 'Zero Trust' security architecture?",
      options: [
        "'Never trust, always verify' — assuming breach and validating every request regardless of origin",
        "Denying all internet access to enterprise workstation laptops",
        "Refusing to use third-party cloud service providers",
        "Eliminating passwords in favor of physical smartcards"
      ],
      correct: 0,
      explanation: "Zero Trust eliminates traditional perimeter-based security models ('castle and moat'). It operates on the principle that threats exist both inside and outside the network, requiring continuous authentication, authorization, and micro-segmentation."
    },
    {
      id: "cyber_11",
      q: "What is a Distributed Denial of Service (DDoS) attack?",
      options: [
        "Overwhelming a target network, server, or service with a flood of distributed traffic from a botnet to disrupt normal availability",
        "Cracking administrator passwords using multiple brute-force worker nodes",
        "Injecting ransomware into multiple client hard drives simultaneously",
        "Deleting database replication logs across distributed nodes"
      ],
      correct: 0,
      explanation: "A DDoS attack leverages a compromised network of machines (botnet) to flood target systems with overwhelming traffic (volumetric, protocol, or application layer), exhausting server bandwidth and CPU to cause denial of service."
    },
    {
      id: "cyber_12",
      q: "What security control defends against Buffer Overflow exploits in compiled binary applications?",
      options: [
        "Stack canaries, Address Space Layout Randomization (ASLR), and Non-Executable Stack (NX bit)",
        "Installing HTTPS SSL certificates on web gateways",
        "Using longer passwords with special characters and symbols",
        "Increasing virtual RAM paging file limits"
      ],
      correct: 0,
      explanation: "Modern OS defenses against buffer overflows include Stack Canaries (detecting stack boundary overwrites), ASLR (randomizing memory layout of process addresses), and NX/DEP (preventing execution in data/stack memory pages)."
    }
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// Helper — get questions for a subject
// ─────────────────────────────────────────────────────────────────────────────
export function getSubjectQuestions(subjectId) {
  return QUESTIONS[subjectId] || [];
}

export function getSubjectMeta(subjectId) {
  return SUBJECTS.find(s => s.id === subjectId) || null;
}

// ─────────────────────────────────────────────────────────────────────────────
// TOPICS — concept-wise study guide (Browse Mode)
// Each topic: { title, tag, summary (comprehensive 180-210 word detailed explanation) }
// ─────────────────────────────────────────────────────────────────────────────
export const TOPICS = {

  dsa: [
    { title: "Array", tag: "Linear DS", summary: "Contiguous block of same-type elements stored sequentially in physical RAM, enabling O(1) constant-time random access via index offset calculation: address = base_address + index * element_size. However, inserting or deleting elements in the middle requires shifting trailing elements, incurring O(n) worst-case time complexity. Arrays have fixed allocation size in compiled low-level languages, necessitating dynamic array wrappers (e.g., C++ std::vector, Java ArrayList) that double memory capacity when full, yielding amortized O(1) append operations. Arrays provide optimal CPU cache locality because sequential memory prefetching minimizes cache misses. Key interview topics include in-place array manipulation, Kadane's algorithm for max subarray sum, Dutch National Flag partitioning, matrix rotations, and prefix sum arrays for fast range sum queries." },
    { title: "Linked List", tag: "Linear DS", summary: "A linear data structure composed of nodes where each node contains a data payload and one or more pointer references to adjacent nodes. Offers O(1) constant-time insertion and deletion at known node positions (such as head or tail), but searching for values requires sequential O(n) pointer traversal. Unlike arrays, memory allocation is non-contiguous, incurring memory overhead for pointer storage (4/8 bytes per reference) and poorer CPU cache performance due to pointer chasing across fragmented memory. Singly, doubly, and circular linked lists serve as structural backbones for LRU caches, OS free-list memory allocators, and lock-free concurrent queues. Essential interview patterns include Floyd's Cycle Detection (Tortoise and Hare), iterative and recursive list reversal, finding midpoints, and merging k-sorted lists." },
    { title: "Stack", tag: "Linear DS", summary: "An abstract LIFO (Last-In, First-Out) linear structure where element push, pop, and peek operations occur strictly at the top in O(1) time complexity. Crucial for managing runtime call stacks during recursive function calls, evaluating and converting infix/postfix expressions (Shunting Yard algorithm), maintaining undo/redo command logs in software editors, and executing Depth-First Search (DFS) traversals. Can be implemented using dynamic arrays or doubly linked lists. Edge cases include stack overflow (exceeding maximum allocated call stack memory limit) and stack underflow (attempting to pop from an empty stack). Advanced interview applications feature Monotonic Stacks to solve next greater/smaller element queries and histogram maximum rectangle areas in linear O(n) time." },
    { title: "Queue", tag: "Linear DS", summary: "An abstract FIFO (First-In, First-Out) linear structure where elements enter at the rear (enqueue) and exit from the front (dequeue) in O(1) time complexity. Fundamental to Breadth-First Search (BFS) graph traversals, operating system CPU process scheduling (round-robin), print job spoolers, and asynchronous message queues. Specialized variants include Circular Queues (preventing array re-allocation), Priority Queues (heap-backed ordering), and Double-Ended Queues (Deques allowing O(1) push/pop at both ends). Monotonic Deques power sliding window maximum/minimum algorithms in O(n) time. In concurrent multi-threaded programming, bounded blocking queues handle producer-consumer thread synchronization and rate-limiting buffers without data corruption." },
    { title: "Binary Search", tag: "Searching", summary: "A logarithmic search algorithm operating on pre-sorted arrays by repeatedly bisecting the active search boundary. Compares the target key against the middle element, discarding half of the remaining search space at each iteration to achieve O(log n) time complexity and O(1) space complexity. Essential for large dataset lookups, lower/upper bound index discovery, and optimizing monotonic decision functions (binary search on answer). Requires random access memory, making standard linked lists unsuitable. Prevents integer overflow during midpoint calculation by using mid = low + (high - low) / 2. Advanced interview problems extend binary search to rotated sorted arrays, matrix searches, peak finding, and finding median of two sorted arrays." },
    { title: "Binary Search Tree (BST)", tag: "Trees", summary: "A node-based binary tree structure enforcing the BST invariant: every node's left subtree contains strictly smaller keys, while its right subtree contains strictly larger keys. In-order traversal visits nodes in sorted order. Search, insertion, and deletion run in average O(log n) time. However, skewed insertion sequences can degenerate a BST into a linear linked list with O(n) performance, necessitating self-balancing trees like AVL Trees (strict height balance) or Red-Black Trees (color balance). BSTs form the foundation for standard library sets and maps (e.g. C++ std::map). Key interview topics include validating BST properties, finding lowest common ancestors (LCA), and BST-to-doubly-linked-list conversion." },
    { title: "Heap", tag: "Trees", summary: "A specialized complete binary tree adhering to the heap invariant: max-heaps guarantee parent keys are ≥ children, while min-heaps enforce parent keys ≤ children. Delivers O(1) time access to the minimum/maximum element and O(log n) time for insertion and deletion (heapify). Array representations map node i to left child 2i + 1 and right child 2i + 2, avoiding pointer memory overhead. Forms the structural basis for Priority Queues, Heap Sort (O(n log n) worst-case), and graph algorithms like Dijkstra's and Prim's. Used in real-time streaming systems to track Top-K frequent elements, running medians via dual-heap setups, and event-driven simulation scheduling." },
    { title: "Hashing", tag: "Hashing", summary: "A data organization technique mapping arbitrary-length keys to fixed-size array indices using a deterministic hash function. Provides average O(1) time complexity for search, insert, and delete operations. Hash collisions are resolved via Separate Chaining (linked lists or balanced trees in bucket slots) or Open Addressing (linear probing, quadratic probing, double hashing). Worst-case time degrades to O(n) under high collision rates or hash flooding security attacks. Table resizing (rehashing) triggers when the load factor exceeds threshold parameters (typically 0.75). Hashing forms the operational foundation of sets, maps, database indexes, distributed cache clusters, and cryptographic message digests." },
    { title: "Sorting — Quick Sort", tag: "Sorting", summary: "A widely used divide-and-conquer sorting algorithm that selects a pivot element, partitions the array into smaller and larger elements around the pivot, and recursively sorts the partitions. Delivers average O(n log n) time complexity with low memory overhead (O(log n) stack space) and superior CPU cache performance due to in-place partitioning (Lomuto or Hoare schemes). Worst-case O(n²) occurs when bad pivots produce completely unbalanced partitions, mitigated by randomized pivot selection or median-of-three heuristics. Unstable sort by default. Preferred in system libraries (e.g., C qsort) because cache locality and minimal auxiliary memory allocation outweigh stability requirements." },
    { title: "Sorting — Merge Sort", tag: "Sorting", summary: "A stable divide-and-conquer sorting algorithm that recursively bisects an array into halves, sorts each half, and merges the sorted sub-arrays. Guarantees consistent O(n log n) time complexity across all cases (best, average, worst). Stable sorting preserves the relative order of duplicate elements. Requires O(n) auxiliary memory space for merge buffers, making it less memory-efficient than Quick Sort for contiguous arrays, but ideal for linked lists (where pointer manipulation avoids extra memory). Forms the foundation of Timsort (used in Python and Java) and external sorting algorithms for multi-gigabyte datasets exceeding RAM capacity." },
    { title: "Graph — BFS", tag: "Graphs", summary: "A level-by-level graph traversal algorithm that explores all immediate neighboring vertices at the current depth before advancing to deeper levels. Uses a FIFO queue and tracks visited vertices, running in O(V + E) time complexity. Guarantees finding the unweighted shortest path between source and target vertices. Space complexity is O(V) to store queue states and visited sets. Multi-source BFS solves simultaneous propagation problems (e.g. wildfire spreading, epidemic tracking, flood fills) efficiently. Essential in social network degree-of-separation calculations, web crawlers, and network broadcast routing." },
    { title: "Graph — DFS", tag: "Graphs", summary: "A graph traversal technique that explores as deep as possible along each branch before backtracking. Uses an explicit or implicit recursion call stack with O(V + E) time complexity and O(H) space complexity, where H is maximum graph depth. Essential for cycle detection in directed and undirected graphs, topological sorting, finding strongly connected components (Kosaraju's and Tarjan's algorithms), and pathfinding in mazes. Backtracking algorithms for N-Queens, Sudoku solvers, subset generation, and Hamiltonian paths build directly upon DFS execution trees." },
    { title: "Dynamic Programming", tag: "DP", summary: "An algorithmic paradigm that solves complex optimization problems by decomposing them into overlapping subproblems, solving each subproblem once, and storing solutions in a lookup table (memoization for top-down or tabulation for bottom-up). Transforms exponential O(2ⁿ) brute-force recursion into polynomial time. Requires identifying optimal substructure and overlapping subproblems. Classic DP problems include Knapsack, Longest Common Subsequence (LCS), Edit Distance, Matrix Chain Multiplication, and Coin Change. Space optimization techniques often compress 2D DP matrices into 1D arrays by maintaining only previous state rows." },
    { title: "Greedy Algorithm", tag: "Greedy", summary: "An algorithmic design paradigm that makes locally optimal choices at each step with the expectation of reaching a global optimum. Fast and memory-light, though it does not guarantee global optimality for all problem domains. Works provably for Huffman coding, Fractional Knapsack, Activity Selection, and minimum spanning tree algorithms (Prim's and Kruskal's). Correctness requires mathematical proof via exchange arguments or greedy-choice property verification. When greedy choices fail to produce global optimums, dynamic programming or exhaustive backtracking must be used instead." },
    { title: "Divide and Conquer", tag: "Paradigm", summary: "A design paradigm that breaks a problem into independent, non-overlapping subproblems of the same type, solves them recursively, and combines their results. Exemplified by Merge Sort, Quick Sort, Binary Search, and Strassen's Matrix Multiplication. Analyzed using the Master Theorem for recurrence relations (T(n) = aT(n/b) + f(n)). Excellent for parallel execution on multi-core CPUs, GPUs, and distributed compute clusters because independent subproblems can be evaluated concurrently without synchronization locks." },
    { title: "Trie", tag: "Trees", summary: "A tree-based retrieval structure (prefix tree) optimized for storing and searching string keys. Nodes represent individual characters, allowing insert, lookup, and prefix matching in O(L) time, where L is string length (independent of dictionary size N). Highly memory-efficient for datasets with extensive shared prefixes. Node children can be stored using fixed arrays of size 26 or dynamic hash maps. Heavily utilized in search engine autocomplete suggestions, dictionary spell-checkers, IP routing tables (longest prefix matching), and T9 predictive text engines." },
    { title: "Dijkstra's Algorithm", tag: "Graphs", summary: "A greedy single-source shortest path algorithm designed for weighted graphs with non-negative edge weights. Employs a min-priority queue to iteratively extract the unvisited vertex with minimum tentative distance and relax its outgoing edges, achieving O((V + E) log V) time complexity. Fails on graphs containing negative edge weights, where Bellman-Ford (O(V·E)) must be used instead. Fundamental to network routing protocols (OSPF, IS-IS) and mapping navigation engines (Google Maps). Fibonacci heap optimizations reduce runtime to O(E + V log V)." },
    { title: "Topological Sort", tag: "Graphs", summary: "A linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u → v, vertex u appears before v. Computed via DFS post-order reversal or Kahn's indegree BFS algorithm in O(V + E) time. Essential for software build dependency resolution (e.g. Makefile, Bazel), course prerequisite ordering, and compilation task scheduling. If a graph contains a directed cycle, topological sorting is impossible, allowing Kahn's algorithm to act as a cycle detector when processed vertex count is less than V." },
    { title: "Two Pointers", tag: "Technique", summary: "An algorithmic technique using two pointer indices to traverse a linear data structure simultaneously, moving toward each other or in parallel at different speeds. Reduces naive O(n²) nested loop searches to linear O(n) time complexity with O(1) auxiliary space. Commonly applied in sorted array target sums, container with most water, palindrome validation, and array partitioning. Fast and Slow pointer (Tortoise and Hare) variations detect linked list cycles and locate middle nodes in a single pass without extra memory allocation." },
    { title: "Sliding Window", tag: "Technique", summary: "A continuous subarray tracking technique maintaining a dynamic window over an array or string, adjusting start and end boundary pointers based on problem constraints. Converts nested O(n²) search loops into linear O(n) execution, ideal for finding maximum sum subarrays, longest substrings with unique characters, and streaming metrics. Fixed-size windows slide by shifting both pointers in tandem, whereas variable-size windows expand the right pointer to satisfy conditions and shrink the left pointer to optimize window size." },
  ],

  dbms: [
    { title: "ACID Properties", tag: "Transactions", summary: "Four fundamental guarantees for relational database transactions: Atomicity ensures all-or-nothing execution; Consistency maintains valid schema constraints before and after execution; Isolation prevents concurrent transactions from interfering with each other; Durability guarantees committed modifications persist permanently even during system crashes. Isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable) control trade-offs between concurrency throughput and anomalies like dirty reads, non-repeatable reads, and phantom reads. Multi-Version Concurrency Control (MVCC) implements isolation by maintaining snapshot versions of rows for concurrent readers and writers without read locks." },
    { title: "Normalization", tag: "Design", summary: "The systematic process of structuring relational database schemas to eliminate data redundancy and prevent insertion, update, and deletion anomalies. Progresses through normal forms: 1NF (atomic column values), 2NF (elimination of partial primary key dependencies), 3NF (elimination of transitive non-key dependencies), and BCNF (Boyce-Codd Normal Form). While higher normalization minimizes data duplication and enforces data integrity, intentional denormalization is often applied to optimize complex read queries. Real-world systems balance 3NF for OLTP transactional databases with denormalized star/snowflake schemas for OLAP data warehouses." },
    { title: "SQL Joins", tag: "SQL", summary: "Relational algebra operations combining records from two or more database tables based on related key columns. INNER JOIN returns matching records in both tables; LEFT JOIN retrieves all records from the left table alongside matching right records; RIGHT JOIN does the reverse; FULL OUTER JOIN returns all rows from both tables, populating NULLs where matches do not exist. Database query optimizers evaluate join execution plans using Nested Loop Joins (small tables), Hash Joins (large unsorted tables), and Sort-Merge Joins (pre-sorted inputs) based on cost-based statistics and index availability." },
    { title: "Indexing", tag: "Performance", summary: "An auxiliary search data structure (typically B+ Trees or Hash tables) enabling database engines to locate specific rows rapidly without performing expensive full table scans. Speeds up SELECT filtering, WHERE clauses, and JOIN operations, but incurs disk space overhead and slows down INSERT, UPDATE, and DELETE operations due to index structure maintenance. Clustered indexes dictate the physical disk storage sequence of rows (one per table), whereas non-clustered indexes store secondary search keys with pointers to physical rows. Covering indexes include all queried columns to avoid secondary table lookups." },
    { title: "Transactions", tag: "Transactions", summary: "A logical sequence of database operations executed as a single atomic unit of work. Managed using Transaction Control Language (TCL) statements: COMMIT finalizes changes, ROLLBACK reverts changes upon error, and SAVEPOINT establishes intermediate rollback checkpoints. Enforces ACID properties during concurrent access. Relational engines write operations to persistent Write-Ahead Logs (WAL) on disk before updating data buffer pages, enabling ARIES recovery algorithms to execute REDO and UNDO passes to restore database consistency after unexpected system crashes." },
    { title: "Primary Key", tag: "Constraints", summary: "A column or composite set of columns uniquely identifying each row in a database table. Automatically enforces UNIQUE and NOT NULL constraints. Relational database engines create a default primary clustered index on primary keys to order physical disk storage for rapid key lookups. Natural primary keys derive from real-world domain attributes (e.g., SSN, VIN), whereas surrogate primary keys use auto-incrementing integers or 128-bit UUIDs to isolate database identity from changing business domain rules." },
    { title: "Foreign Key", tag: "Constraints", summary: "A column in a child table referencing the Primary Key of a parent table, establishing a relational link and enforcing referential integrity. Prevents orphan child records by rejecting non-existent parent keys, offering automated cascading rules like ON DELETE CASCADE or ON UPDATE SET NULL. Essential for enforcing relational data models, though high-scale distributed databases sometimes enforce referential integrity at application level to avoid distributed lock overhead and cross-shard foreign key verification delays." },
    { title: "ER Model", tag: "Design", summary: "Entity-Relationship model: a high-level conceptual data modeling framework representing domain entities as tables, entity attributes as columns, and associations as relationships (1:1, 1:N, M:N). Serves as the foundational design step prior to generating physical SQL database DDL schemas. Uses Chen's or Crow's Foot notation. Many-to-many (M:N) relationships cannot be directly implemented in relational tables and must be decomposed into two 1:N relationships using an intermediate junction (associative) table containing foreign keys." },
    { title: "SQL Aggregates", tag: "SQL", summary: "Built-in mathematical functions (COUNT, SUM, AVG, MIN, MAX) calculating a single scalar summary output across groups of table rows. Used alongside GROUP BY clauses to segment data into buckets, and filtered post-aggregation using HAVING clauses rather than standard WHERE row filters. Advanced SQL window functions (OVER clause, PARTITION BY, ROW_NUMBER, RANK, DENSE_RANK, LEAD, LAG) compute sliding aggregate metrics across sets of related rows without collapsing individual table rows into single summary outputs." },
    { title: "Deadlock in DBMS", tag: "Concurrency", summary: "A concurrency blocking condition where two or more database transactions mutually hold locks on resources the other requires, creating an unresolvable waiting cycle. DBMS engines continuously run deadlock detection algorithms using Wait-For Graphs (WFG) to detect cycle loops and automatically abort one transaction (the victim) to release locks. Deadlock prevention strategies include Strict 2-Phase Locking (2PL), lock timeout thresholds, and ordering resource access sequentially across application SQL queries." },
    { title: "Views", tag: "SQL", summary: "A virtual database table defined by an underlying SQL SELECT query that executes dynamically whenever queried. Views do not store physical data on disk (unlike base tables). They simplify complex multi-table joins, enforce security by hiding sensitive table columns, and present clean, consistent data abstractions to reporting applications. Materialized Views physically store query results on disk and require manual or trigger-based refreshes, providing sub-second analytical query speeds over massive datasets." },
    { title: "Stored Procedures", tag: "SQL", summary: "Precompiled collections of SQL queries and procedural control logic (IF statements, loops) stored directly inside the database server catalog. Executed via explicit CALL commands, reducing network round-trip latency by executing multi-query operations on the DB server, improving execution speed via cached query execution plans, and establishing strict security boundaries. Trade-offs include vendor lock-in (PL/SQL vs T-SQL), version control complexity, and putting compute load on database servers." },
    { title: "CAP Theorem", tag: "Distributed DB", summary: "A foundational theorem stating a distributed data system can simultaneously guarantee at most two of three properties: Consistency (all nodes read identical data simultaneously), Availability (every request receives a non-error response), and Partition Tolerance (system operates despite network communication drops). Since network partitions are inevitable in real-world systems, architectures must choose between CP or AP designs. PACELC theorem expands CAP by stating that during normal operation (else), systems choose between Latency (L) and Consistency (C)." },
    { title: "NoSQL vs SQL", tag: "Database Types", summary: "SQL databases are relational, table-based, strict-schema systems emphasizing ACID guarantees, complex JOINs, and strong consistency (ideal for financial and transactional domains). NoSQL databases are non-relational, flexible-schema systems optimized for horizontal scaling, high write throughput, and eventual consistency. NoSQL paradigms include Document (MongoDB), Key-Value (Redis), Wide-Column (Cassandra), and Graph (Neo4j). Modern architectures use Polyglot Persistence, combining SQL for core transactions with NoSQL for caching and real-time search." },
    { title: "Sharding", tag: "Scalability", summary: "A horizontal database partitioning architecture where a massive database table is divided into smaller independent chunks (shards) distributed across multiple database server nodes. Guided by a hash-based or range-based Shard Key. Dramatically increases write throughput and storage capacity beyond single-server hardware limits. Trade-offs include complex cross-shard joins, distributed transaction overhead (Two-Phase Commit / 2PC), and the need for consistent hashing or lookup routing tables when rebalancing shards." },
  ],

  os: [
    { title: "Process vs Thread", tag: "Fundamentals", summary: "A Process is an independent execution program with dedicated address space, file descriptors, environment variables, and memory protection — incurring high context-switching overhead. A Thread is a lightweight unit of execution within a process sharing memory, heap, and static resources with sibling threads, enabling fast context switching but requiring concurrency synchronization. Multi-threading leverages multi-core CPUs for parallel performance, but an unhandled memory fault in one thread crashes the entire process." },
    { title: "CPU Scheduling", tag: "Scheduling", summary: "The core OS subsystem managing how processes transition onto the CPU core. Non-preemptive algorithms (FCFS, Shortest Job First) run tasks to completion, while preemptive algorithms (Round Robin, Multilevel Feedback Queue, Priority Scheduling) interrupt running processes based on time quantums or task urgency to maximize throughput and responsiveness. Multilevel Feedback Queue (MLFQ) dynamically adjusts process priority based on CPU vs I/O bound behavior, preventing CPU-bound tasks from starving interactive I/O tasks." },
    { title: "Deadlock", tag: "Synchronization", summary: "A permanent blocking condition where a set of processes are stuck because each holds a resource needed by another process in the set. Requires four Coffman conditions simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Handled via prevention (breaking one condition), avoidance (Banker's Algorithm checking safe states), or detection and recovery (Wait-For Graphs). Resource Allocation Graphs (RAG) detect cycles to identify deadlocked threads." },
    { title: "Virtual Memory", tag: "Memory", summary: "A memory management abstraction granting applications the illusion of a vast, contiguous address space exceeding physical RAM capacity. Uses page tables and Hardware Memory Management Units (MMU) to translate virtual addresses into physical RAM locations, swapping inactive memory pages to disk (swap space) when RAM is exhausted. Isolates process memory, preventing buggy or malicious applications from reading or corrupting physical memory belonging to other processes or the kernel." },
    { title: "Paging", tag: "Memory", summary: "A non-contiguous memory management scheme dividing virtual address space into fixed-size pages and physical memory into identical frames (typically 4KB). The OS page table maps virtual pages to physical frames, completely eliminating external memory fragmentation while incurring minor internal fragmentation. Translation Lookaside Buffers (TLB) act as high-speed hardware caches for page table entries, speeding up virtual-to-physical address translation." },
    { title: "Semaphore", tag: "Synchronization", summary: "A non-negative integer variable used for synchronization and resource management across concurrent processes. Modified atomically via wait() [P] and signal() [V] operations. Binary semaphores function like locks, while counting semaphores control access to a finite pool of identical hardware/software resources. Solves classical synchronization problems like Producer-Consumer, Readers-Writers, and Dining Philosophers when implemented with proper locking sequences." },
    { title: "Mutex", tag: "Synchronization", summary: "A mutual exclusion locking primitive ensuring only one thread executes a critical code section at any given time. Threads attempting to acquire a locked mutex block until the owner thread releases it. Unlike binary semaphores, mutexes enforce strict ownership — only the thread that locked the mutex can unlock it. Reentrant (recursive) mutexes allow the same thread to acquire a lock multiple times without causing self-deadlock." },
    { title: "Race Condition", tag: "Synchronization", summary: "An undesirable concurrency flaw where system output depends unpredictably on the relative execution sequence or timing of concurrent threads accessing shared memory. Occurs when at least one thread modifies shared state without proper synchronization. Resolved by enclosing critical code sections within synchronization primitives (mutexes, semaphores, atomic instructions). Static code analysis and ThreadSanitizers help catch data races." },
    { title: "Page Replacement", tag: "Memory", summary: "The OS algorithm selecting which physical RAM page to evict to disk when a page fault occurs and no free memory frames remain. Algorithms include FIFO (oldest out), LRU (Least Recently Used — evicts least recently accessed page), and Belady's Optimal algorithm (theoretical benchmark evicting page used furthest in future). Belady's Anomaly occurs in FIFO where increasing physical frames can paradoxically increase page fault counts." },
    { title: "Context Switch", tag: "Scheduling", summary: "The process of saving the hardware execution state (registers, program counter, stack pointer) of a currently running process or thread and restoring the saved state of the next scheduled task. Enables multitasking, but incurs CPU overhead due to state saving, scheduling decision logic, and CPU cache invalidation. Thread context switching is significantly faster than process switching because virtual memory page tables remain active." },
    { title: "Thrashing", tag: "Memory", summary: "A severe memory overload state where the OS spends significantly more time swapping virtual memory pages in and out of disk storage than executing actual application code. Occurs when combined active working memory sets exceed physical RAM capacity, causing CPU utilization to drop toward zero. Resolved by terminating low-priority processes, adding physical RAM, or enforcing the Working Set Model to allocate minimum required frames." },
    { title: "Kernel vs User Mode", tag: "Fundamentals", summary: "User Mode is a restricted execution state for user applications, blocking direct access to hardware devices or kernel memory space. Kernel Mode is a fully privileged execution state where the OS kernel executes system tasks with unrestricted hardware access. CPU ring architecture (Ring 0 for Kernel, Ring 3 for User) enforces boundary security. Mode transitions occur securely via system calls, hardware interrupts, or CPU exceptions." },
    { title: "System Call", tag: "Fundamentals", summary: "The programmatic interface enabling user applications to request privileged OS kernel services, such as file I/O (read/write), process creation (fork/exec), networking (socket), and memory allocation (mmap). Triggers a CPU software trap that transitions execution from user mode to kernel mode. System call overhead is higher than standard function calls due to context switching, hardware ring transitions, and parameter validation." },
    { title: "File System", tag: "Storage", summary: "The structured OS storage layer responsible for organizing, naming, storing, and retrieving files on persistent storage media. Uses inodes to store metadata (permissions, file size, block pointers) and directory entries to map names to inodes. Modern formats (ext4, NTFS, APFS) use journaling to record metadata changes before executing writes, enabling fast filesystem recovery after unexpected power failures or system crashes." },
    { title: "Banker's Algorithm", tag: "Deadlock", summary: "A deadlock avoidance algorithm designed by Edsger Dijkstra for resource allocation. Before granting a resource request, it simulates the allocation to test if the system remains in a 'safe state' — verifying a execution sequence exists where all processes can complete without deadlocking. If unsafe, the requesting process is delayed. Requires processes to declare maximum resource requirements in advance, making it theoretically valuable but rarely used in general-purpose OS kernels." },
  ],

  systemdesign: [
    { title: "Horizontal vs Vertical Scaling", tag: "Scalability", summary: "Vertical scaling (scale-up) adds hardware capacity (CPU, RAM, SSD) to an existing server — easy to implement but bound by hardware ceilings and single points of failure. Horizontal scaling (scale-out) adds more server instances to a distributed pool, offering infinite capacity scaling and high availability when coupled with load balancing. Stateless application architectures enable seamless horizontal scaling, whereas stateful database scaling requires sharding and replication." },
    { title: "Load Balancer", tag: "Infrastructure", summary: "A critical networking layer distributing incoming web traffic across multiple application servers to optimize capacity, minimize response times, and prevent server overload. Operates at Layer 4 (Transport/TCP) or Layer 7 (Application/HTTP). Uses algorithms like Round Robin, Least Connections, and IP Hashing while providing health-check routing. High availability load balancers deploy in active-passive pairs with floating virtual IPs to avoid single points of failure." },
    { title: "Caching", tag: "Performance", summary: "Storing high-demand data in ultra-fast volatile memory (like Redis or Memcached) to bypass slow database queries and lower latency. Implemented using patterns like Cache-Aside, Read-Through, Write-Through, and Write-Back. Requires robust TTL and eviction policies (LRU/LFU) to manage memory and cache invalidation. Cache stampede (thundering herd) occurs when hot cache keys expire simultaneously, mitigated by mutex locks or probabilistic early expiry." },
    { title: "CAP Theorem", tag: "Distributed Systems", summary: "A foundational principle stating a distributed data system can simultaneously guarantee only two of three properties: Consistency (all nodes read identical data), Availability (every request receives a response), and Partition Tolerance (system operates despite network outages). Since network partitions are inevitable, systems choose CP or AP design. PACELC expands CAP by stating that even during normal operation (else), systems choose between Latency (L) and Consistency (C)." },
    { title: "SQL vs NoSQL", tag: "Database", summary: "SQL databases feature rigid schemas, relational integrity, complex JOIN capabilities, and ACID guarantees — ideal for structured financial and transactional domain data. NoSQL databases offer flexible schemas, dynamic scaling, high throughput, and eventual consistency — ideal for unstructured data, real-time analytics, and web-scale applications. Document stores handle hierarchical JSON data, Key-Value stores handle ultra-fast caching, and Graph DBs model complex relationship networks." },
    { title: "Database Sharding", tag: "Database", summary: "A horizontal database scaling strategy where a massive database table is broken into smaller independent chunks (shards) spread across multiple physical server instances. Guided by a hash or range-based Shard Key. Dramatically increases write throughput, but makes cross-shard joins and distributed transactions complex. Poor shard key choices cause hot spots where one shard receives disproportionate traffic, requiring resharding or secondary indexing strategies." },
    { title: "Message Queue", tag: "Async", summary: "An asynchronous communications backbone that decouples message producers from message consumers. Messages are stored temporarily until processed, enabling background processing, traffic peak smoothing (load leveling), and fault tolerance. Popular tools include Apache Kafka, RabbitMQ, and AWS SQS. Kafka uses log-based pub-sub streaming with consumer groups, whereas RabbitMQ uses AMQP exchange routing for complex message delivery patterns." },
    { title: "CDN", tag: "Performance", summary: "Content Delivery Network: a globally distributed network of edge caching servers positioned physically closer to end users. Delivers static assets (HTML, images, CSS, video streams) with minimal network latency, dramatically lowering origin server bandwidth demands and mitigating DDoS traffic spikes. Edge workers (Cloudflare Workers, AWS Lambda@Edge) extend CDNs to execute lightweight serverless logic right at the network edge." },
    { title: "API Gateway", tag: "Microservices", summary: "A centralized single point of entry for client requests in microservice architectures. Encapsulates internal service topologies, executing cross-cutting concerns such as request routing, SSL termination, authentication/authorization, rate limiting, request logging, and response aggregation (Backend-for-Frontend pattern). Solves client protocol mismatch by converting external REST/GraphQL requests to internal gRPC microservice calls." },
    { title: "Circuit Breaker", tag: "Resilience", summary: "A fault-tolerance design pattern that prevents cascading failures across microservices. Monitors remote calls; if downstream failures cross a defined threshold, the circuit 'opens', immediately returning fallback responses without waiting for timeouts. Re-tests downstream health periodically before closing back to normal. Three internal states (Closed, Open, Half-Open) ensure degraded graceful functionality under heavy network strain." },
    { title: "Consistent Hashing", tag: "Distributed Systems", summary: "A distributed hashing technique mapping both data keys and server nodes onto a virtual hash ring. When nodes are added or removed, only K/N keys are remapped (where K is total keys and N is server nodes). Essential for distributed caching (Memcached) and databases (Cassandra) to minimize data movement. Virtual nodes (vnodes) assign multiple ring points to each physical server, ensuring uniform data distribution." },
    { title: "Rate Limiting", tag: "Security", summary: "A protective mechanism regulating the rate of incoming API requests per user, IP address, or API key. Prevents DDoS attacks, brute-force exploits, and server resource exhaustion. Implemented using algorithms like Token Bucket, Leaky Bucket, Fixed Window Counter, and Sliding Window Log. Distributed rate limiters utilize centralized Redis stores with atomic Lua scripts to maintain global counts across servers." },
    { title: "Reverse Proxy", tag: "Infrastructure", summary: "An intermediary server deployed in front of web servers to inspect, handle, and route incoming client requests. Provides security by hiding backend server IP addresses, performing SSL/TLS termination, executing load balancing, compressing responses, and serving cached static content. Common solutions include Nginx and HAProxy. Differs from forward proxies, which sit in front of clients to filter outgoing internet requests." },
    { title: "Microservices", tag: "Architecture", summary: "An architectural style structuring an application as a suite of small, loosely coupled, independently deployable services organized around business capabilities. Each service manages its own database. Enhances continuous deployment and team independence, but increases operational overhead, network latency, and distributed state management. Requires robust service discovery, distributed tracing (Jaeger/Zipkin), and centralized logging." },
    { title: "Eventual Consistency", tag: "Distributed Systems", summary: "A weak consistency model in distributed systems guaranteeing that, given no new updates, all data replicas will eventually converge to identical values. Used by high-availability systems (Amazon DynamoDB, Cassandra) prioritizing sub-millisecond response speeds and partition tolerance over immediate strict consistency. Read/Write quorums (R + W > N) tune consistency levels dynamically per request." },
  ],

  se: [
    { title: "SOLID Principles", tag: "Design", summary: "Five OOP design principles for software maintainability: Single Responsibility (one reason to change), Open/Closed (open for extension, closed for modification), Liskov Substitution (subtypes must be substitutable for base types), Interface Segregation (small specific interfaces), and Dependency Inversion (depend on abstractions, not concretions). Adhering to SOLID minimizes code rigidity, fragile dependencies, and structural technical debt in large codebases." },
    { title: "Agile Methodology", tag: "Process", summary: "An iterative software development approach emphasizing continuous delivery, adaptive planning, team collaboration, and rapid response to changing requirements. Frameworks like Scrum structure work into time-boxed iterations (sprints) featuring Sprint Planning, Daily Standups, Sprint Reviews, and Retrospectives. Emphasizes working software over comprehensive documentation and customer collaboration over contract negotiation." },
    { title: "Design Patterns", tag: "Design", summary: "Standardized, reusable architectural solutions to recurring software engineering design challenges. Categorized into Creational patterns (Singleton, Factory, Builder), Structural patterns (Adapter, Decorator, Proxy), and Behavioral patterns (Observer, Strategy, Command). Formalized by the Gang of Four (GoF). Design patterns provide common team vocabulary and prevent reinventing architectural components." },
    { title: "TDD", tag: "Testing", summary: "Test-Driven Development: a discipline operating on a rapid Red-Green-Refactor development cycle. Developers write a failing automated test first (Red), write the minimal production code to pass the test (Green), and then clean up the design (Refactor). Produces modular, highly maintainable code with high test coverage. Ensures code act as self-documenting specifications and prevents regression bugs." },
    { title: "CI/CD", tag: "DevOps", summary: "Continuous Integration (CI) automatically builds and tests code changes whenever developers push to a repository. Continuous Delivery/Deployment (CD) automatically releases validated code to staging or production environments. Eliminates deployment integration friction, reduces release risk, and shortens feedback loops. Pipelines incorporate linting, security vulnerability scanning, and automated end-to-end testing." },
    { title: "DRY Principle", tag: "Design", summary: "Don't Repeat Yourself: a fundamental principle dictating that every piece of domain knowledge or logic must have a single, unambiguous representation within a system. Eliminates code duplication, making future updates less error-prone and reducing code maintenance overhead. Balance DRY with WET (Write Everything Twice) to avoid premature abstraction over code that only looks similar by coincidence." },
    { title: "Clean Code", tag: "Quality", summary: "Code written to be easily read, understood, and maintained by human developers. Emphasizes meaningful variable naming, small single-purpose functions, minimal code comments (self-documenting code), robust error handling, and adherence to SOLID and DRY design standards. Code is read far more often than it is written; clean code optimizes for developer reading speed and cognitive ease." },
    { title: "Technical Debt", tag: "Quality", summary: "The implied future rework cost incurred when choosing a quick, hacky implementation over a well-architected solution. Similar to financial debt, technical debt accrues interest in the form of increased bug frequency and slower feature development, requiring intentional refactoring to pay down. Managed through tech-debt backlogs, architecture reviews, and allocating sprint capacity to refactoring." },
    { title: "Unit vs Integration Testing", tag: "Testing", summary: "Unit tests verify individual functions or components in isolation using test mocks and stubs for fast execution. Integration tests verify that multiple modules, databases, or external services function correctly together. End-to-End (E2E) tests validate complete user journeys across the entire system application stack. The Testing Pyramid guides strategy: many fast unit tests, fewer integration tests, and minimal slow E2E tests." },
    { title: "Code Review", tag: "Process", summary: "The practice of peer developers inspecting proposed source code changes prior to merging into the primary codebase branch. Primary goals include identifying bugs early, verifying architectural standards, sharing domain knowledge across the engineering team, and maintaining code quality standards. Effective code reviews focus on design, correctness, and security rather than superficial formatting automated by linters." },
    { title: "SDLC Models", tag: "Process", summary: "Software Development Life Cycle frameworks guiding software creation. Sequential models like Waterfall follow rigid, linear phase progressions. Iterative models like Agile and Scrum foster evolutionary development. Risk-driven models like Spiral prioritize early risk analysis and continuous prototyping. Model choice depends on requirement stability, regulatory compliance needs, and project complexity." },
    { title: "MVC Pattern", tag: "Architecture", summary: "Model-View-Controller: an architectural pattern separating application concerns into three distinct layers. The Model manages domain data and business logic; the View renders the user interface presentation; the Controller processes user inputs, updates the Model, and refreshes the View. Decouples UI rendering from database access, allowing frontend and backend developers to work independently." },
    { title: "KISS & YAGNI", tag: "Design", summary: "KISS (Keep It Simple, Stupid) advocates for simple, understandable code over complex over-engineering. YAGNI (You Aren't Gonna Need It) advises against building speculative functionality until explicitly required. Together, they prevent premature optimization and unnecessary code bloat. Simple designs have fewer edge-case bugs, are easier to test, and adapt faster when business requirements evolve." },
    { title: "Version Control (Git)", tag: "Tools", summary: "A distributed version control system tracking source code modifications over time. Features branching mechanisms for isolated feature development, merging strategies for combining work, and history tracking via immutable commits. Workflows like Git Flow and Trunk-Based Development structure team collaboration. Distributed architecture enables full offline commit capability and complete repository clone history." },
    { title: "Refactoring", tag: "Quality", summary: "The process of restructuring existing internal code without altering its external runtime behavior. Reduces code complexity, improves readability, and removes anti-patterns while relying on automated unit test suites to guarantee functional stability throughout the transformation. Executed in small, incremental steps (Extract Method, Rename Symbol, Replace Conditional with Polymorphism)." },
  ],

  aiml: [
    { title: "Supervised Learning", tag: "Core Concept", summary: "A machine learning paradigm where models are trained on labeled datasets containing paired inputs and ground-truth targets. Learns a mapping function f(x) → y. Divided into Classification (predicting discrete categorical labels) and Regression (predicting continuous numerical values). Common algorithms include Linear/Logistic Regression, SVMs, and Decision Trees. Requires significant human effort for dataset labeling and annotation." },
    { title: "Unsupervised Learning", tag: "Core Concept", summary: "A paradigm where models analyze unlabeled data to discover hidden underlying patterns, distributions, or groupings without human guidance. Tasks include Clustering (K-Means, Hierarchical), Dimensionality Reduction (PCA, t-SNE for feature compression and visualization), and Anomaly Detection. Useful for market segmentation and data exploration. Serves as a foundation for self-supervised pre-training in modern large models." },
    { title: "Overfitting & Underfitting", tag: "Model Evaluation", summary: "Overfitting occurs when a model learns training noise and specific details, failing to generalize to unseen test data (high variance). Underfitting occurs when a model is too simple to capture underlying patterns (high bias). Countered using techniques like regularization, cross-validation, data augmentation, and feature selection. Visualized via learning curves comparing training loss against validation loss." },
    { title: "Train/Val/Test Split", tag: "Methodology", summary: "The practice of splitting datasets into three distinct subsets: Training Set (used to optimize model weights), Validation Set (used to tune hyperparameters and evaluate model selection during development), and Test Set (held out strictly to evaluate final unbiased generalization performance). Data leakage across splits must be strictly avoided by performing preprocessing transformations (scaling/imputation) fit only on training data." },
    { title: "Gradient Descent", tag: "Optimization", summary: "An iterative optimization algorithm used to minimize a model's loss function by taking steps proportional to the negative gradient of the function w.r.t. parameters. Variants include Batch GD (uses full dataset), Stochastic GD (uses 1 sample), and Mini-Batch GD (uses small batches). Advanced optimizers include Adam, RMSprop, and Momentum. Learning rate schedule (decay/warmup) controls step sizes to prevent oscillation or getting stuck in local minima." },
    { title: "Neural Networks", tag: "Deep Learning", summary: "Computational models inspired by biological brains, composed of interconnected layers of artificial neurons (nodes). Input features flow through hidden layers weighted by parameters, applying non-linear activation functions (ReLU, Sigmoid). Trained using Backpropagation and Gradient Descent to learn complex hierarchical feature representations. Deep architectures (CNNs for vision, Transformers for sequential data) scale performance with compute and data volume." },
    { title: "Precision & Recall", tag: "Evaluation", summary: "Evaluation metrics for classification models. Precision = TP / (TP + FP) measures the accuracy of positive predictions. Recall = TP / (TP + FN) measures the proportion of actual positives captured. The F1-Score is the harmonic mean of both, essential when evaluating imbalanced datasets where accuracy is misleading. Precision-Recall curves trade off false positives against false negatives based on operational cost bounds." },
    { title: "Regularization", tag: "Model Training", summary: "Techniques introduced to reduce model variance and prevent overfitting. L1 Regularization (Lasso) adds absolute weight penalties, driving unused feature weights to zero for feature selection. L2 Regularization (Ridge) penalizes squared weights, shrinking them smoothly. Dropout randomly deactivates neurons during neural network training. Early stopping halts training when validation loss stops improving." },
    { title: "Transfer Learning", tag: "Deep Learning", summary: "A technique where a model pre-trained on a massive general dataset (e.g., ImageNet, BERT, GPT) is reused as the starting point for a related specialized target task. The base network layers are frozen while top layers are fine-tuned on smaller domain datasets, drastically reducing training time and data requirements. Enables state-of-the-art accuracy in specialized medical, legal, and industrial computer vision and NLP tasks." },
    { title: "Cross-Validation", tag: "Methodology", summary: "A statistical technique for evaluating model generalization performance. In k-Fold Cross-Validation, the dataset is randomly partitioned into k equal folds. The model is trained on k-1 folds and evaluated on the remaining fold, repeating k times. Averaging results mitigates data split bias and provides reliable performance estimates. Stratified k-fold preserves target class ratio distributions across every split fold." },
    { title: "Bias-Variance Tradeoff", tag: "Core Concept", summary: "The fundamental conflict in machine learning between Bias (error from erroneous assumptions / underfitting) and Variance (error from sensitivity to small fluctuations in training data / overfitting). The goal of model training is to achieve optimal model complexity that minimizes Total Error = Bias² + Variance + Irreducible Noise. Ensemble methods like Bagging reduce variance, while Boosting reduces bias." },
    { title: "Random Forest", tag: "Ensemble Methods", summary: "An ensemble learning method combining multiple decision trees trained via bootstrap aggregating (bagging) and random feature selection. Predictions are aggregated via majority voting (classification) or averaging (regression). Highly robust against overfitting, handles non-linear relationships well, and provides feature importance metrics. Out-Of-Bag (OOB) error estimation evaluates performance without separate validation sets." },
    { title: "Backpropagation", tag: "Deep Learning", summary: "The foundational training algorithm for artificial neural networks. Computes the partial derivatives of the loss function with respect to every weight parameter by applying the calculus chain rule backward from the output layer to the input layer. These gradients update model weights via gradient descent. Automatic differentiation frameworks (PyTorch, TensorFlow) construct dynamic execution graphs to automate gradient calculations." },
    { title: "Clustering (K-Means)", tag: "Unsupervised", summary: "An unsupervised algorithm partitioning n data points into k distinct clusters. Iteratively assigns data points to the nearest cluster centroid based on Euclidean distance, and updates centroids to the mean of assigned points until convergence. Optimal k is selected using the Elbow Method or Silhouette Analysis. Sensitive to initial centroid placement (mitigated by K-Means++) and outlier points." },
    { title: "Feature Engineering", tag: "Data Prep", summary: "The process of extracting, transforming, and creating domain-relevant features from raw data to enhance machine learning model performance. Operations include one-hot encoding for categorical variables, scaling (StandardScaler, MinMaxScaler), handling missing data, log transformations, and feature interactions. Domain expertise combined with feature selection (RFE, feature importance) determines model upper bound performance." },
  ],

  cn: [
    { title: "OSI Model", tag: "Fundamentals", summary: "A 7-layer conceptual framework standardizing network communications: Layer 1 Physical (bit transmission), Layer 2 Data Link (MAC framing), Layer 3 Network (IP routing), Layer 4 Transport (TCP/UDP segments), Layer 5 Session, Layer 6 Presentation (encryption/compression), and Layer 7 Application (HTTP, DNS). Encapsulates data from top to bottom. Real-world internet protocols run on the simpler 4-layer TCP/IP suite (Link, Internet, Transport, Application)." },
    { title: "TCP vs UDP", tag: "Transport Layer", summary: "TCP is a connection-oriented, reliable protocol providing guaranteed ordered packet delivery, error checking, flow control (sliding window), and congestion management — used for HTTP, SSH, and email. UDP is a connectionless, lightweight protocol offering fast, unacknowledged transmission — used for DNS, VoIP, streaming, and gaming where speed outweighs reliability. TCP headers carry 20 bytes of overhead compared to UDP's 8-byte minimal header." },
    { title: "IP Addressing", tag: "Network Layer", summary: "Numeric identifiers assigned to network interfaces. IPv4 uses 32-bit addresses formatted as dotted decimal (e.g. 192.168.1.1). IPv6 uses 128-bit hexadecimal addresses to overcome IPv4 exhaustion. Subnet masks separate Network and Host portions, while Private IP ranges (10.0.0.0/8, 192.168.0.0/16) are routed internally via NAT. Loopback address (127.0.0.1) targets local host interface internally." },
    { title: "DNS", tag: "Application Layer", summary: "Domain Name System: the hierarchical, distributed database translating human-friendly domain names (e.g., google.com) into machine-routable IP addresses. Uses recursive and authoritative resolvers querying root servers, TLD servers, and authoritative nameservers. Caches DNS records (A, AAAA, CNAME, MX) based on TTL values. DNS over HTTPS (DoH) encrypts queries to prevent ISP tracking and eavesdropping." },
    { title: "HTTP/HTTPS", tag: "Application Layer", summary: "HTTP is a stateless client-server request-response protocol running over TCP port 80. HTTPS secures communication over TCP port 443 by layering TLS/SSL encryption, ensuring data confidentiality, integrity, and server authentication. HTTP/2 introduces binary framing and request multiplexing; HTTP/3 utilizes QUIC over UDP. RESTful APIs use HTTP verbs (GET, POST, PUT, DELETE) for state operations." },
    { title: "TCP 3-Way Handshake", tag: "Transport Layer", summary: "The process establishing a reliable TCP connection: 1) Client sends SYN packet; 2) Server responds with SYN-ACK; 3) Client sends ACK packet. Synchronizes initial sequence numbers (ISNs) and window sizes for reliable data flow. Connection termination follows a 4-way handshake using FIN and ACK control flags. SYN flood attacks exploit this by sending fake SYNs without sending final ACKs, mitigated by SYN cookies." },
    { title: "Subnetting", tag: "Network Layer", summary: "The practice of logically partitioning a single IP network into smaller, isolated sub-networks using subnet masks. Expressed via CIDR notation (e.g., /24). Reduces broadcast domains, conserves IP address allocations, enhances routing efficiency, and improves network security posture through access control lists. Network address is first IP; Broadcast address is last IP in the subnet block." },
    { title: "NAT", tag: "Network Layer", summary: "Network Address Translation: a technique enabling multiple devices on a private local network to share a single public IP address when communicating over the internet. Operates via Port Address Translation (PAT), modifying IP headers and port mappings to conserve IPv4 space and provide perimeter security. Breaks peer-to-peer end-to-end direct reachability, solved by STUN/TURN traversal protocols." },
    { title: "Firewall", tag: "Security", summary: "A network security appliance or software layer monitoring and filtering incoming and outgoing traffic based on predetermined security rules. Operates as Packet Filters (stateless inspecting headers), Stateful Inspection (tracking connection state tables), or Next-Generation Firewalls (NGFW executing deep packet inspection). Placed at network perimeters and host boundaries to block unauthorized access and port scans." },
    { title: "ARP", tag: "Data Link Layer", summary: "Address Resolution Protocol: resolves a known Layer 3 IP address to a physical Layer 2 MAC address on a local Ethernet segment. Broadcasts an ARP Request frame ('Who has IP X?'); the target node responds with a unicast ARP Reply. Mappings are stored in a local ARP cache table. ARP Spoofing attacks poison cache tables to execute Man-In-The-Middle (MITM) traffic interception." },
    { title: "TLS/SSL", tag: "Security", summary: "Transport Layer Security: a cryptographic protocol providing end-to-end security over internet communications. Uses asymmetric public-key cryptography for handshaking and server authentication, and symmetric key encryption (AES) for fast session data transfer, ensuring confidentiality, integrity, and non-repudiation. TLS 1.3 reduces handshake latency to 1-RTT and eliminates outdated weak cipher suites." },
    { title: "VPN", tag: "Security", summary: "Virtual Private Network: creates a secure, encrypted tunnel over an untrusted public network (like the internet). Encapsulates and encrypts data packets using protocols such as IPsec, OpenVPN, or WireGuard, granting remote clients secure virtual access to a private enterprise network. Split-tunneling routes only corporate traffic through the VPN while direct internet traffic bypasses the tunnel." },
    { title: "Network Topology", tag: "Fundamentals", summary: "The physical or logical arrangement of connected nodes in a network. Star Topology connects all nodes to a central switch (common in modern LANs); Mesh Topology links every node to multiple peers for high fault tolerance; Bus Topology relies on a shared backbone cable; Ring Topology passes data sequentially along a loop. Enterprise backbones deploy redundant mesh topologies to guarantee uptime." },
    { title: "Bandwidth vs Latency", tag: "Performance", summary: "Bandwidth measures the maximum data capacity of a network pipe in bits per second (Mbps/Gbps). Latency measures the time delay for a data packet to travel from source to destination in milliseconds (ms). High bandwidth with high latency can still result in sluggish interactive application performance. Latency components include propagation, transmission, processing, and queuing delay." },
    { title: "CDN", tag: "Performance", summary: "Content Delivery Network: a distributed system of edge servers located across global points of presence (PoPs). Caches static web content (images, scripts, videos) close to end users, minimizing latency, reducing origin server load, and absorbing volumetric distributed denial-of-service (DDoS) attacks. Dynamic site acceleration uses optimized route caching to speed up non-cacheable API calls." },
  ],

  oop: [
    { title: "Classes & Objects", tag: "Fundamentals", summary: "A Class is a user-defined blueprint or template specifying state variables (attributes) and behaviors (methods). An Object is a concrete instance of a class allocated in memory with distinct attribute values. OOP models software systems as networks of interacting objects sending messages to one another. Instantiation invokes constructors to initialize memory state. Classes foster reusability, modularity, and encapsulation in domain-driven software design." },
    { title: "Encapsulation", tag: "Pillar", summary: "The fundamental pillar of bundling data attributes and operating methods within a single class while restricting direct access to internal state via private/protected access modifiers. Exposes controlled public methods (getters/setters), enforcing data validation, invariants, and implementation hiding. Prevents external code from corrupting internal object state, reducing software coupling and making internal code refactoring safe." },
    { title: "Inheritance", tag: "Pillar", summary: "A mechanism allowing a child class (subclass) to derive attributes and methods from a parent class (superclass), facilitating code reuse and establishing an 'is-a' relationship. Supports single, multilevel, and hierarchical structures, but deep inheritance trees should be avoided in favor of composition. Multiple class inheritance (supported in C++, Python, but restricted in Java/C#) can cause the Diamond Problem, resolved via interface implementation." },
    { title: "Polymorphism", tag: "Pillar", summary: "The ability for different object classes to respond to the same method call in unique ways. Compile-time polymorphism is achieved through Method Overloading (same method name, different parameters). Runtime polymorphism is achieved via Method Overriding using dynamic dispatch over object reference types. Enables writing generic code against base class abstractions that seamlessly handles newly added subclasses without modification." },
    { title: "Abstraction", tag: "Pillar", summary: "The practice of hiding complex internal implementation details and exposing only necessary high-level interfaces to the user. Implemented using Abstract Classes (which provide partial implementation) and Interfaces (which enforce contracts). Reduces system coupling and hides architectural complexity. Developers interact with clear abstraction contracts (e.g. List, JDBC Connection) without worrying about underlying concrete implementations." },
    { title: "Method Overriding", tag: "Polymorphism", summary: "Occurs when a subclass provides a specific implementation for a method already defined in its superclass using the exact same signature (name, parameters, return type). Enables runtime polymorphism (dynamic binding) where the executed method version is determined by the actual runtime object instance. Uses @Override annotations to prevent compiler signature mismatched errors. Virtual method tables (vtables) resolve calls dynamically." },
    { title: "Method Overloading", tag: "Polymorphism", summary: "Defining multiple methods within the same class sharing identical names but differing in parameter count, types, or order. Resolved at compile-time (static binding). Enhances code readability by providing multiple ways to invoke a concept, though return type differences alone cannot distinguish overloaded methods. Avoid excessive overloading to prevent developer API confusion." },
    { title: "Abstract Class", tag: "Abstraction", summary: "A restricted class that cannot be instantiated directly with the 'new' keyword. Contains abstract methods (declarations without bodies) that subclasses must implement, as well as concrete methods with default implementations. Serves as a foundational parent blueprint for closely related sub-classes. Abstract classes can maintain instance variables and state, unlike traditional pure interfaces." },
    { title: "Interface", tag: "Abstraction", summary: "A pure architectural contract defining method signatures that conforming classes must implement. Enables multiple inheritance of type (a class can implement multiple interfaces). Supports complete decoupling in enterprise applications by allowing code to depend on contracts rather than concrete class implementations. Modern languages (Java 8+, C#) support default/static method implementations within interfaces." },
    { title: "SOLID Principles", tag: "Design", summary: "Five fundamental object-oriented design principles: Single Responsibility, Open/Closed (open for extension, closed for modification), Liskov Substitution (subclasses replaceable for base classes), Interface Segregation (focused interfaces), and Dependency Inversion (depend on abstractions, not concrete implementations). Adhering to SOLID minimizes code rigidity, fragile dependencies, and structural technical debt in large enterprise codebases." },
    { title: "Composition vs Inheritance", tag: "Design", summary: "Design trade-off between 'Has-a' (Composition) and 'Is-a' (Inheritance) relationships. Composition embeds component objects inside another class, promoting loose coupling, dynamic flexibility, and easier testing. Inheritance creates tight coupling and fragile base class dependencies. Design guidelines prefer composition over inheritance because component behaviors can be swapped dynamically at runtime." },
    { title: "Singleton Pattern", tag: "Design Pattern", summary: "A creational design pattern guaranteeing that a class has only one instance in memory while providing a global access point to it. Implemented using a private constructor, a static instance reference, and thread-safe lazy initialization (e.g., double-checked locking). Common for loggers, database connection pools, and thread pools. Overuse creates global mutable state and hinders unit test isolation." },
    { title: "Factory Pattern", tag: "Design Pattern", summary: "A creational design pattern providing an interface for instantiating objects without specifying their concrete classes explicitly. The Factory Method delegates object instantiation logic to subclasses, while Abstract Factory creates families of related objects, promoting loose coupling between creator and created objects. Simplifies adding new product types without modifying existing client instantiation code." },
    { title: "Observer Pattern", tag: "Design Pattern", summary: "A behavioral pattern defining a one-to-many dependency where a Subject automatically notifies all registered Observer objects of state changes. Decouples event sources from listeners, widely applied in GUI event handling, message brokers, and Model-View-Controller (MVC) reactive state management. Prevents memory leaks by ensuring observers unregister when destroyed (Lapsed Listener problem)." },
    { title: "Dependency Injection", tag: "Design", summary: "A design technique implementing Dependency Inversion by supplying (injecting) external dependencies into a class rather than allowing the class to instantiate them internally. Implemented via Constructor, Setter, or Interface injection, drastically improving unit testability by allowing easy mock object substitution. Frameworks like Spring and InversifyJS automate dependency graph assembly." },
  ],

  // ── WEB DEV TOPICS ────────────────────────────────────────────────────────
  webdev: [
    {
      title: "HTML5 Semantic Elements",
      tag: "Structure & SEO",
      summary: "Semantic HTML establishes meaningful document structure by utilizing descriptive tags such as header, nav, main, article, section, aside, and footer rather than unsemantic generic div containers. These elements provide essential structural context to web crawlers, search engines, and assistive screen reader technologies, dramatically enhancing web accessibility (a11y) and automated indexing. Semantic elements also enforce structured document outlines, clarify layout semantics for developer handoffs, and streamline CSS selector targeting. Proper nesting prevents accessibility tree errors and guarantees compliance with WCAG standards."
    },
    {
      title: "CSS Box Model & Flexbox",
      tag: "Layout & Styling",
      summary: "The CSS Box Model governs how every HTML element is rendered as a rectangular box comprising content, padding, border, and margin. Configuring box-sizing: border-box ensures padding and borders are factored into calculated widths, eliminating overflow anomalies. Flexbox introduces a one-dimensional layout system managing alignment, distribution, and ordering of child items along a main and cross axis. Flex properties like flex-grow, flex-shrink, and flex-basis dynamically adapt interfaces across viewport dimensions without legacy float hacks or rigid pixel coordinates."
    },
    {
      title: "CSS Grid Layout",
      tag: "Layout & Styling",
      summary: "CSS Grid is a two-dimensional layout engine engineered to structure content across intersecting rows and columns simultaneously. By defining explicit grid tracks with fr fractional units, repeat functions, and minmax constraints, developers build complex responsive viewports with minimal CSS overhead. Grid template areas provide intuitive spatial labeling of UI zones, while auto-fit and auto-fill enable responsive wrapping without media query duplication. Grid excels at overarching page architectures, dashboard layouts, and complex asymmetric component arrangements."
    },
    {
      title: "JavaScript Event Loop & Concurrency",
      tag: "Runtime Internals",
      summary: "JavaScript runs on a single-threaded runtime utilizing an Event Loop to orchestrate non-blocking asynchronous I/O operations. The call stack tracks active execution frames. When asynchronous tasks like timers, network requests, or DOM events resolve, their callbacks are delegated to task queues. The event loop continuously evaluates whether the call stack is vacant, prioritizing the Microtask Queue (Promise reactions, MutationObserver) before processing the Macrotask Queue (setTimeout, I/O events). Understanding this ordering prevents UI thread starvation and race conditions."
    },
    {
      title: "Closures & Lexical Scope",
      tag: "JS Fundamentals",
      summary: "A closure represents the pairing of an inner function with its surrounding lexical scope references. In JavaScript, inner functions retain persistent access to outer variable bindings even after the enclosing outer function has completed execution and left the call stack. Closures enable private state encapsulation, currying, function factories, and memoization patterns. However, retaining unneeded variables within long-lived closures can prevent garbage collection sweeps, resulting in unintended memory leaks in single-page web applications."
    },
    {
      title: "Promises & Async/Await",
      tag: "Asynchronous JS",
      summary: "Promises model asynchronous operations with three distinct lifecycle states: pending, fulfilled, or rejected. Chaining promises via .then() and .catch() mitigates nested callback hell, while Promise.all, Promise.race, and Promise.allSettled manage concurrent execution flows. Async/await provides syntactic sugar over native promises, enabling developers to write asynchronous code with synchronous readability, clean try/catch error boundaries, and simplified debugging stack traces across complex asynchronous distributed pipelines."
    },
    {
      title: "React Virtual DOM & Reconciliation",
      tag: "React Framework",
      summary: "React abstracts direct browser DOM manipulation through an in-memory Virtual DOM tree representation. When component state or props change, React invokes render cycles to produce a new Virtual DOM tree and executes a heuristic O(n) diffing algorithm called reconciliation. Fiber architecture allows React to split reconciliation into interruptible chunks, prioritizing urgent user inputs over background rendering. React batches mutations into minimal real DOM updates, drastically reducing costly browser layout recalculations and repaints."
    },
    {
      title: "React Hooks Architecture",
      tag: "React Framework",
      summary: "Hooks allow functional React components to harness state management and lifecycle capabilities without class declarations. Core primitives include useState for local state, useEffect for side-effect synchronization and teardown, useMemo for caching expensive computations, and useCallback for preserving reference equality of functions across re-renders. Custom hooks extract cross-cutting business logic into reusable units. Strict rules of hooks ensure deterministic hook execution order aligned with React internal fiber linked lists."
    },
    {
      title: "REST APIs & Client Networking",
      tag: "Networking & APIs",
      summary: "Representational State Transfer (REST) is an architectural style utilizing stateless HTTP methods (GET, POST, PUT, PATCH, DELETE) to manipulate uniform resource identifiers (URIs). Web clients consume REST endpoints using the Fetch API or Axios client libraries, managing headers, JSON payload serialization, error codes, and authentication tokens. Solid client networking designs implement interceptors for token refresh, exponential backoff retries, response caching, and error toast feedback for resilient communication."
    },
    {
      title: "CORS & Web Security (XSS / CSRF)",
      tag: "Web Security",
      summary: "Web applications must navigate browser security boundaries established by the Same-Origin Policy. Cross-Origin Resource Sharing (CORS) relies on server HTTP response headers (Access-Control-Allow-Origin) to authorize cross-domain asset requests. Web security defenses must actively neutralize Cross-Site Scripting (XSS) through automated context-aware output encoding and Content Security Policy (CSP) headers, alongside Cross-Site Request Forgery (CSRF) via SameSite cookie flags and anti-CSRF token verification."
    },
    {
      title: "Critical Rendering Path & Performance",
      tag: "Web Performance",
      summary: "The Critical Rendering Path encompasses the sequential stages browsers execute to convert HTML, CSS, and JS into rendered pixels: parsing DOM and CSSOM, computing the Render Tree, performing Layout geometry calculations, and Painting pixels into GPU compositing layers. Optimizing web vitals (LCP, INP, CLS) requires minimizing render-blocking resources, leveraging critical inline CSS, code-splitting bundles via dynamic imports, lazy-loading offscreen imagery, and scheduling background tasks using requestIdleCallback."
    },
    {
      title: "Web Storage & Client State",
      tag: "Browser APIs",
      summary: "Modern browsers provide client-side data persistence mechanisms tailored for varied lifecycle and capacity needs. Cookies (up to 4KB) store session tokens and transmit automatically with HTTP requests when configured with HttpOnly and Secure flags. Web Storage API supplies localStorage (persistent across browser reboots, ~5MB) and sessionStorage (scoped to active tab lifecycle). IndexedDB delivers an asynchronous, transactional NoSQL database capable of storing gigabytes of structured offline data for Progressive Web Apps."
    }
  ],

  // ── JAVA TOPICS ──────────────────────────────────────────────────────────
  java: [
    {
      title: "JVM Architecture & Memory Areas",
      tag: "JVM Internals",
      summary: "The Java Virtual Machine (JVM) interprets and just-in-time compiles portable bytecode into native machine instructions. Its runtime data areas consist of the Heap (shared space for dynamic object allocations), Stack (per-thread frames for local variables and method invocation contexts), Metaspace (class metadata storage in native memory), Program Counter registers, and Native Method Stacks. Understanding memory boundary separation helps diagnose memory leaks, stack overflow anomalies, and JVM OutOfMemoryError exceptions in enterprise production applications."
    },
    {
      title: "Garbage Collection & Generational Heap",
      tag: "JVM Internals",
      summary: "Java manages heap memory through automated Garbage Collection (GC) utilizing generational hypotheses: most objects die young. The heap is segregated into Young Generation (Eden and Survivor spaces) and Old/Tenured Generation. Minor GC reclaims dead objects from Eden, promoting surviving long-lived objects to Old Generation, which is reclaimed via Major/Full GC. Production JVMs employ low-pause collectors such as G1GC, ZGC, and Shenandoah to achieve predictable low-millisecond stop-the-world pauses."
    },
    {
      title: "Java Collections Framework",
      tag: "Data Structures",
      summary: "The java.util Collections Framework provides standardized data structures centered on List, Set, and Queue interfaces, rooted under Collection, alongside Map hierarchies. Key implementations include ArrayList (dynamic array with fast indexed access), LinkedList (doubly-linked nodes), HashSet (backed by HashMap for O(1) set operations), and TreeSet (Red-Black tree maintaining sorted order). Developers choose collections based on algorithmic complexity, memory locality, ordering guarantees, and concurrent access requirements."
    },
    {
      title: "HashMap Internals & Collision Handling",
      tag: "Data Structures",
      summary: "Java HashMap stores key-value pairs in an array of hash buckets indexed via key.hashCode() bit spreading. Collisions are handled using separate chaining. Since Java 8, when a bucket exceeds 8 nodes and the table contains at least 64 buckets, linked lists transform into balanced Red-Black trees (TreeNode), improving worst-case search complexity from O(n) to O(log n). Resizing doubles bucket capacity when load factor (default 0.75) is surpassed, re-indexing entries across new table partitions."
    },
    {
      title: "Multithreading & Concurrency Utilities",
      tag: "Concurrency",
      summary: "Java supports concurrent execution through native threads, synchronized locks, and the java.util.concurrent package. Advanced concurrency primitives include ReentrantLock for fine-grained locking, CountDownLatch and CyclicBarrier for synchronization barriers, and ThreadPoolExecutor for thread lifecycle reuse. The volatile keyword guarantees memory visibility across CPU cores by bypassing thread-local caches, while AtomicInteger utilizes hardware-level Compare-And-Swap (CAS) operations to achieve lock-free thread safety."
    },
    {
      title: "Java Streams & Functional Programming",
      tag: "Modern Java",
      summary: "Java 8 introduced the Stream API and lambda expressions, enabling functional, declarative processing of sequences of elements. Streams support intermediate operations (filter, map, sorted, flatMap) that execute lazily, followed by terminal operations (collect, forEach, reduce) that trigger pipeline computation. Parallel streams utilize the ForkJoinPool to transparently split workloads across CPU cores. Streams encourage immutability and concise data transformation pipelines without mutable loop counters."
    },
    {
      title: "Exception Handling Architecture",
      tag: "Language Fundamentals",
      summary: "Java models error conditions under the java.lang.Throwable hierarchy, divided into Errors (serious system-level failures like OutOfMemoryError) and Exceptions. Exceptions further divide into Checked Exceptions (must be declared via throws or caught, like IOException) and Unchecked RuntimeExceptions (NullPointerException, IllegalArgumentException). Robust error handling relies on try-with-resources for automatic resource closing (AutoCloseable), customized domain exceptions, and centralized exception handlers."
    },
    {
      title: "Generics & Type Erasure",
      tag: "Type System",
      summary: "Java Generics provide compile-time type safety, eliminating explicit runtime type casting and detecting incompatible types before deployment. To maintain backward compatibility with legacy JVM bytecode, Java employs Type Erasure: the compiler validates generic types and then strips type parameters, replacing them with raw bounds (or Object) while inserting necessary casts. Wildcards (? extends T, ? super T) enforce PECS (Producer Extends, Consumer Super) guidelines for flexible API design."
    },
    {
      title: "String Pool & Immutability",
      tag: "Language Fundamentals",
      summary: "Strings in Java are immutable; their internal character data cannot be modified after instantiation. String literals reside in the String Constant Pool in Metaspace/Heap, allowing identical literals to share memory references. Immutability guarantees thread safety without synchronization locks, safe usage as Map keys through cached hash codes, and security when passing sensitive parameters. String concatenation in loops should utilize StringBuilder to avoid generating unnecessary intermediate heap garbage."
    },
    {
      title: "Spring Core, IoC & Dependency Injection",
      tag: "Enterprise Java",
      summary: "Spring Framework revolutionizes enterprise application design via Inversion of Control (IoC) and Dependency Injection (DI). The Spring IoC container oversees the lifecycle, configuration, and dependency graphs of application beans defined via annotations (@Component, @Service, @Autowired). Constructor injection enforces immutability and simplifies unit testing with mock objects. Spring AOP (Aspect-Oriented Programming) decouples cross-cutting concerns like declarative transactions, logging, and security."
    },
    {
      title: "JDBC & Hibernate ORM",
      tag: "Data Access",
      summary: "Java Database Connectivity (JDBC) defines the low-level API for executing SQL queries and managing database transactions. Hibernate, an Object-Relational Mapping (ORM) framework implementing Jakarta Persistence (JPA), bridges the impedance mismatch between relational database tables and object-oriented domain entities. Hibernate delivers automated schema generation, first- and second-level caching, lazy loading, and HQL/JPQL querying, reducing boilerplate database access code."
    },
    {
      title: "Interfaces, Abstract Classes & SOLID",
      tag: "OOP Design",
      summary: "Java implements polymorphic abstraction through abstract classes and interfaces. Interfaces define behavior contracts, supporting multiple inheritance of type and default/static methods since Java 8. Abstract classes offer partial implementations and state encapsulation. Adhering to SOLID principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) produces decoupled, maintainable class hierarchies that are easily extensible."
    }
  ],

  // ── PYTHON TOPICS ────────────────────────────────────────────────────────
  python: [
    {
      title: "Python Memory Management & GC",
      tag: "Runtime Internals",
      summary: "CPython allocates and reclaims object memory using reference counting as its primary mechanism. Every object maintains an ob_refcnt counter incremented when referenced and decremented when references go out of scope; objects reaching zero are deallocated immediately. To resolve circular references that reference counting cannot reclaim, Python deploys a cyclic garbage collector organized into three generations (0, 1, 2) that inspects container objects using pointer tracking algorithms."
    },
    {
      title: "Global Interpreter Lock (GIL)",
      tag: "Runtime Internals",
      summary: "The Global Interpreter Lock (GIL) is a mutex lock in CPython that restricts execution of Python bytecode to a single native thread at any given moment. Designed to safeguard CPython memory management and reference counting from race conditions, the GIL allows multi-threading to thrive on I/O-bound tasks while preventing CPU-bound threads from achieving parallel multi-core performance in a single process. Developers circumvent GIL CPU bottlenecks via the multiprocessing module or C extensions."
    },
    {
      title: "Decorators & Metaprogramming",
      tag: "Advanced Python",
      summary: "Python decorators are first-class functions that accept another function as an input, extend or wrap its execution logic, and return the modified callable. Applied via @decorator syntactic sugar, decorators manage logging, timing, authentication, caching, and rate limiting. Preserving original function metadata requires functools.wraps. Python metaprogramming also encompasses class decorators, dunder method manipulation, and metaclasses (classes of classes) that intercept class creation."
    },
    {
      title: "Generators, Iterators & Yield",
      tag: "Functional Python",
      summary: "Python iterators adhere to the iterator protocol by implementing __iter__() and __next__() dunder methods, terminating with StopIteration. Generator functions simplify iterator creation using the yield keyword. When called, generators return lazy iterables that produce elements on-demand rather than allocating complete arrays into RAM upfront. This makes generators essential for streaming multi-gigabyte log files, database cursor processing, and memory-constrained data pipelines."
    },
    {
      title: "List, Dict & Set Comprehensions",
      tag: "Pythonic Idioms",
      summary: "Comprehensions provide concise, highly readable syntax for creating collections from iterables through declarative filtering and transformation expressions. Python optimizes list, set, and dictionary comprehensions at the bytecode level, yielding superior execution speed compared to imperative for-loops with explicit .append() calls. Generator expressions extend this syntax to lazy evaluation, saving memory when collections do not require immediate realization."
    },
    {
      title: "OOP, Dunder Methods & Magic Attributes",
      tag: "OOP Design",
      summary: "Python supports object-oriented architecture featuring single and multiple inheritance, dynamic duck typing, and special 'dunder' (double underscore) magic methods. Dunder methods hook into Python language syntax: __init__ initializes instance state, __str__ and __repr__ configure string representation, __len__ handles length queries, and __getitem__ enables bracket indexing. Magic methods allow custom classes to integrate seamlessly with native Python operations and protocols."
    },
    {
      title: "Context Managers & 'with' Statement",
      tag: "Resource Management",
      summary: "Context managers orchestrate deterministic setup and teardown of external resources (file descriptors, database connections, threading locks) using the with statement. Classes implement context managers through __enter__() and __exit__() dunder methods, guaranteeing resource cleanup even if unhandled exceptions emerge within the execution block. The contextlib module provides the @contextmanager decorator to convert generator functions into concise context managers."
    },
    {
      title: "Asyncio & Cooperative Multitasking",
      tag: "Concurrency",
      summary: "The asyncio library enables single-threaded concurrent execution utilizing an event loop, coroutines, and async/await syntax. Instead of relying on OS thread preemption, asyncio employs cooperative multitasking: coroutines voluntarily yield control back to the event loop at I/O boundaries (such as network calls or database queries). This architecture scales to tens of thousands of concurrent network connections with minimal memory overhead, powering modern web frameworks like FastAPI."
    },
    {
      title: "Python Data Structures & Collections",
      tag: "Data Structures",
      summary: "Python provides built-in collections alongside the specialized collections module. Lists are mutable dynamic arrays, tuples are immutable fixed sequences, sets are hash tables of unique keys, and dicts are compact hash maps preserving insertion order. The collections module introduces deque (double-ended queues with O(1) appends and pops), Counter for frequency tracking, defaultdict for handling missing keys, and namedtuple for readable lightweight structures."
    },
    {
      title: "Exception Handling & Tracebacks",
      tag: "Language Fundamentals",
      summary: "Python handles runtime exceptions using try, except, else, and finally blocks. Catching specific exception types prevents masking unexpected failures. The else block executes only if no exceptions were raised, while the finally block guarantees execution of cleanup actions. Custom exceptions inherit from the built-in Exception class. Python 3's exception chaining (raise from) preserves original traceback contexts across architectural boundaries."
    },
    {
      title: "Modules, Packages & Virtual Environments",
      tag: "Tooling & Ecosystem",
      summary: "Python projects organize code into modules (individual .py files) and packages (directories containing __init__.py). Python locates modules via sys.path search order. Virtual environments (venv, poetry, conda) isolate project dependencies, preventing version conflicts between third-party packages across different local projects. Packaging standards employ pyproject.toml to define project metadata, build systems, and distribution configurations."
    },
    {
      title: "NumPy & Vectorized Computing",
      tag: "Data Science & Performance",
      summary: "NumPy serves as the foundational library for scientific computing in Python by offering ndarray objects: contiguous, homogeneous multidimensional arrays implemented in C. NumPy eliminates slow Python interpreter loops through vectorized operations and array broadcasting, executing element-wise operations directly on contiguous memory with SIMD hardware acceleration. NumPy underpins the entire data science, machine learning, and AI ecosystem including Pandas, SciPy, and PyTorch."
    }
  ],

  // ── CLOUD TOPICS ─────────────────────────────────────────────────────────
  cloud: [
    {
      title: "Cloud Computing Models (IaaS, PaaS, SaaS)",
      tag: "Cloud Architecture",
      summary: "Cloud service models categorize infrastructure responsibility between cloud provider and customer. Infrastructure as a Service (IaaS, e.g. AWS EC2) delivers raw compute, storage, and networking, leaving OS and application maintenance to the client. Platform as a Service (PaaS, e.g. Heroku, AWS Elastic Beanstalk) provides fully managed runtimes and databases. Software as a Service (SaaS, e.g. Google Workspace, Salesforce) offers turnkey applications accessed via browsers with zero infrastructure management."
    },
    {
      title: "AWS Core Services & Global Infrastructure",
      tag: "AWS Services",
      summary: "Amazon Web Services organizes infrastructure globally into geographic Regions, each housing multiple physically separated Availability Zones (AZs) connected through low-latency fiber links. Core foundational services include Elastic Compute Cloud (EC2) for scalable virtual servers, Simple Storage Service (S3) for durable object storage, Relational Database Service (RDS) for managed database engines, and Route 53 for highly available DNS routing."
    },
    {
      title: "Virtual Private Cloud (VPC) & Networking",
      tag: "Cloud Networking",
      summary: "A Virtual Private Cloud (VPC) establishes an isolated private software-defined network in the cloud. Architects segment VPC address spaces into public and private subnets using CIDR notation. Internet Gateways (IGW) route public traffic, while NAT Gateways permit private subnet instances to initiate outbound connections without exposing public IPs. Network Access Control Lists (NACLs) act as stateless subnet firewalls, while Security Groups serve as stateful instance-level firewalls."
    },
    {
      title: "Docker Containerization Fundamentals",
      tag: "Containers & DevOps",
      summary: "Docker packages application code, runtime, system tools, and libraries into immutable container images defined via Dockerfiles. Containers leverage Linux kernel namespaces (for process, mount, and network isolation) and cgroups (for CPU and memory resource quotas) to achieve lightweight virtualization without running full guest operating systems. Containers guarantee environmental consistency across development, staging, and production environments."
    },
    {
      title: "Kubernetes Architecture & Orchestration",
      tag: "Orchestration",
      summary: "Kubernetes orchestrates containerized workloads across server clusters. The Control Plane (API Server, etcd, Scheduler, Controller Manager) maintains desired cluster state. Worker Nodes run kubelet, kube-proxy, and container runtimes to execute Pods (the smallest deployable units). Kubernetes manages automated container scheduling, self-healing pod restarts, horizontal pod auto-scaling (HPA), rolling zero-downtime deployments, and service discovery with load balancing."
    },
    {
      title: "Serverless Architecture & Event-Driven Systems",
      tag: "Serverless",
      summary: "Serverless architectures (AWS Lambda, Azure Functions, Cloud Functions) execute modular code in ephemeral containers in response to event triggers (HTTP requests, queue messages, file uploads). The cloud provider completely automates server provisioning, operating system patching, and horizontal scaling. Users are billed exclusively for active execution milliseconds and request volume, enabling highly responsive, cost-effective microservices without idle server costs."
    },
    {
      title: "Infrastructure as Code (IaC) & Terraform",
      tag: "DevOps & Automation",
      summary: "Infrastructure as Code (IaC) replaces manual console provisioning with declarative configuration files subject to version control and automated testing. HashiCorp Terraform uses HashiCorp Configuration Language (HCL) to orchestrate multi-cloud resources. Terraform maintains state files tracking provisioned infrastructure, computes deterministic execution plans (terraform plan), and provisions updates incrementally (terraform apply), ensuring reproducibility and eliminating configuration drift."
    },
    {
      title: "CI/CD Pipelines & DevOps Automation",
      tag: "DevOps & Automation",
      summary: "Continuous Integration and Continuous Deployment (CI/CD) pipelines automate the software release lifecycle from code commit to production delivery. CI systems (GitHub Actions, GitLab CI, Jenkins) trigger automated unit testing, linting, and security vulnerability scanning on pull requests. CD pipelines automate container builds, environment configuration, artifact publishing, and automated canary or blue-green production deployments, minimizing deployment risk."
    },
    {
      title: "Cloud Storage Models & Databases",
      tag: "Data Storage",
      summary: "Cloud platforms provide distinct storage paradigms: Object Storage (AWS S3) for unstructured files and static assets with 99.999999999% durability, Block Storage (AWS EBS) for high-IOPS virtual drive attachments to VMs, and File Storage (AWS EFS) for shared NFS network filesystems. Managed database offerings span relational databases (RDS, Aurora) with automated replication, alongside NoSQL key-value/document stores (DynamoDB, CosmosDB) delivering single-digit millisecond latency at scale."
    },
    {
      title: "Cloud Security, IAM & Zero Trust",
      tag: "Cloud Security",
      summary: "Cloud security relies on the Shared Responsibility Model: providers secure the cloud infrastructure, while customers secure data, identity, and application configurations within the cloud. Identity and Access Management (IAM) controls authentication and fine-grained authorization policies following the Principle of Least Privilege. Implementing Zero Trust mandates continuous identity verification, encrypted data in-transit (TLS) and at-rest (KMS), and centralized audit logging (CloudTrail)."
    },
    {
      title: "High Availability & Auto-Scaling",
      tag: "Reliability & Scale",
      summary: "High availability designs deploy multi-AZ redundant compute instances behind Elastic Load Balancers to eliminate single points of failure. Auto Scaling Groups dynamically provision or terminate VM instances in response to fluctuating metric thresholds (CPU usage, network traffic, queue depth). Cross-region replication and active-active architectures deliver disaster recovery capabilities with low Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO)."
    },
    {
      title: "Cloud Observability & Distributed Tracing",
      tag: "Site Reliability",
      summary: "Cloud observability synthesizes the three pillars: Metrics (numerical time-series data like CPU and memory usage), Logs (structured application and system event records), and Distributed Traces (tracking request flows through interconnected microservices). Tools such as AWS CloudWatch, Prometheus, Grafana, and OpenTelemetry provide real-time dashboards, automated threshold alarms, and latency bottleneck isolation across complex distributed microservice meshes."
    }
  ],

  // ── CYBERSECURITY TOPICS ─────────────────────────────────────────────────
  cybersecurity: [
    {
      title: "The CIA Triad & Threat Modeling",
      tag: "Security Fundamentals",
      summary: "The CIA Triad defines the bedrock principles of information security: Confidentiality (restricting data access to authorized entities), Integrity (guaranteeing information accuracy and preventing unauthorized tampering), and Availability (ensuring systems remain accessible to legitimate users). Threat modeling methodologies like STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege) systematically identify vulnerabilities during system design phases."
    },
    {
      title: "Symmetric & Asymmetric Cryptography",
      tag: "Cryptography",
      summary: "Cryptography safeguards data privacy and authenticity. Symmetric encryption (AES, ChaCha20) uses a single secret key for both encryption and decryption, offering rapid throughput ideal for encrypting bulk data at rest. Asymmetric encryption (RSA, Elliptic Curve Cryptography) employs a mathematically linked public/private key pair: data encrypted with the public key can only be decrypted by the corresponding private key, resolving key distribution challenges and powering digital signatures."
    },
    {
      title: "Cryptographic Hashing & Salted Hashes",
      tag: "Cryptography",
      summary: "Cryptographic hash functions (SHA-256, BLAKE3) deterministically convert arbitrary data into fixed-size digest strings. Key properties include one-way irreversibility and collision resistance. Storing passwords securely requires salted key derivation functions such as bcrypt, Argon2, or PBKDF2: appending a unique random cryptographic salt defeats precomputed Rainbow Table attacks, while tunable work factors slow down hardware GPU brute-force attacks."
    },
    {
      title: "TLS/SSL Handshake & PKI",
      tag: "Network Security",
      summary: "Public Key Infrastructure (PKI) underpins digital certificates issued by trusted Certificate Authorities (CAs). Transport Layer Security (TLS 1.3) protects internet traffic by authenticating server certificates and executing an ephemeral Diffie-Hellman key exchange during handshake initialization. This establishes symmetric session keys for subsequent traffic, guaranteeing data confidentiality, message integrity via HMACs, and Forward Secrecy against compromised private keys."
    },
    {
      title: "OWASP Top 10 Web Vulnerabilities",
      tag: "Web App Security",
      summary: "The Open Web Application Security Project (OWASP) Top 10 identifies critical web security risks, including Broken Access Control, Cryptographic Failures, Injection attacks, Insecure Design, Security Misconfiguration, and Server-Side Request Forgery (SSRF). Development teams adopt OWASP guidelines to implement defensive coding practices, automated SAST/DAST vulnerability scanning, and secure software development lifecycle (SSDLC) governance."
    },
    {
      title: "SQL Injection & Parameterized Queries",
      tag: "Web App Security",
      summary: "SQL Injection (SQLi) occurs when malicious SQL fragments are concatenated into untrusted database query strings, enabling attackers to bypass authentication, extract confidential records, or drop tables. Defeating SQLi requires Parameterized Queries and Prepared Statements, which strictly separate executable SQL code from user-supplied data inputs. Secondary defenses include least-privilege database user accounts and Web Application Firewalls (WAF)."
    },
    {
      title: "Cross-Site Scripting (XSS) Types & Mitigation",
      tag: "Web App Security",
      summary: "XSS occurs when applications inject untrusted script payloads into rendered web pages. Variants include Stored XSS (persistent in databases), Reflected XSS (mirrored in immediate request URLs), and DOM-based XSS (executed client-side in the DOM). XSS allows attackers to hijack session cookies, deface sites, or harvest keystrokes. Defenses require automated context-aware output encoding, strict Content Security Policy (CSP) headers, and HttpOnly cookie flags."
    },
    {
      title: "CSRF & SameSite Cookie Protection",
      tag: "Web App Security",
      summary: "Cross-Site Request Forgery (CSRF) tricks an authenticated victim's browser into transmitting unauthorized state-changing requests to a target application that relies solely on ambient credentials (like cookies). Modern defenses enforce the SameSite cookie attribute (Strict or Lax), preventing cross-site requests from including session cookies. Robust architectures additionally validate unique, cryptographically random Anti-CSRF Synchronizer Tokens on non-GET state-modifying requests."
    },
    {
      title: "Modern Authentication: OAuth 2.0, OIDC & JWT",
      tag: "Identity & Access",
      summary: "Modern identity architectures separate authentication from authorization. OAuth 2.0 is an authorization delegation protocol allowing third-party applications to access resources via scoped Access Tokens without exposing user credentials. OpenID Connect (OIDC) extends OAuth 2.0 to provide identity authentication via signed ID Tokens. JSON Web Tokens (JWT) encapsulate stateless cryptographically signed claims, requiring secure signature verification and protected storage to prevent token theft."
    },
    {
      title: "Network Security: Firewalls, IDS & IPS",
      tag: "Network Security",
      summary: "Network perimeters employ layered defenses to inspect and control traffic flows. Stateful packet inspection firewalls and Next-Generation Firewalls (NGFW) enforce Layer 3–7 access control rules. Intrusion Detection Systems (IDS) passively monitor packet streams for known attack signatures and anomalous behavioral patterns. Intrusion Prevention Systems (IPS) actively intercept, drop malicious packets, and block attacking IP addresses in real time."
    },
    {
      title: "Zero Trust Security & Micro-segmentation",
      tag: "Enterprise Security",
      summary: "Zero Trust replaces outdated perimeter-based 'castle-and-moat' architectures with the tenet: 'never trust, always verify'. Zero Trust mandates that every request—originating internally or externally—must be strictly authenticated, authorized, and encrypted. Network micro-segmentation divides workloads into granular security zones, preventing lateral movement of adversaries who compromise individual nodes within enterprise corporate environments."
    },
    {
      title: "Penetration Testing, Red Teaming & Incident Response",
      tag: "Offensive & Defensive Security",
      summary: "Offensive security teams conduct vulnerability assessments, penetration tests, and adversarial Red Team exercises to simulate realistic cyberattacks against corporate assets. Defensive Blue Teams monitor Security Operations Center (SOC) telemetry using SIEM and EDR solutions. Effective Incident Response (IR) plans establish rapid containment, eradication, forensic post-mortem analysis, and disaster recovery procedures to minimize operational business disruption."
    }
  ],
};

export function getSubjectTopics(subjectId) {
  return TOPICS[subjectId] || [];
}
