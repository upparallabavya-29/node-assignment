# Node.js Internals – Theory

 1. Node.js Architecture

Node.js is built to run JavaScript outside the browser using an event-driven and non-blocking architecture. It is made up of several important layers.

- a) JavaScript Engine (V8)
- V8 is the JavaScript engine developed by Google.
- It converts JavaScript code into machine code so that it can be executed by the system.
- It is fast and optimized for performance.
- Node.js uses V8 to run JavaScript on the server.

b) Node.js Core APIs
- These are built-in modules provided by Node.js such as:
  - fs (File System)
  - http
  - path
  - os
- They allow developers to perform operations like file handling, networking, and system interaction.
- These APIs expose low-level features in a simple JavaScript interface.

c) Native Bindings
- Native bindings connect JavaScript code with C/C++ code.
- They act as a bridge between V8 and low-level system libraries.
- For example, file system operations written in C++ are made available to JavaScript through bindings.

d) Event Loop
- The event loop is responsible for handling asynchronous operations.
- It continuously checks:
- If there are callbacks to execute
- If there are timers or I/O tasks ready
- This allows Node.js to perform non-blocking operations using a single main thread.

-----------------------------------------------------------

2. libuv

a) What is libuv?
- libuv is a C library used internally by Node.js.
- It provides the event loop, thread pool, and asynchronous I/O operations.
- It helps Node.js perform tasks like file reading, networking, and timers.

b) Why Node.js needs libuv
- JavaScript alone cannot handle low-level system operations.
- libuv allows Node.js to:
- Access the file system
- Handle networking
- Run background tasks without blocking the main thread
- It makes Node.js cross-platform by handling OS-level differences.

c) Responsibilities of libuv
- Managing the event loop
- Handling asynchronous I/O operations
- Maintaining the thread pool
- Executing timers, file system operations, and DNS lookups

-----------------------------------------------------------

3. Thread Pool

a) What is a thread pool?
- A thread pool is a group of background threads used to perform heavy or blocking tasks.
- These threads run tasks in parallel without blocking the main JavaScript thread.

b) Why Node.js uses a thread pool?
- Node.js is single-threaded for JavaScript execution.
- Some operations (like file system and cryptography) are time-consuming.
- The thread pool allows these tasks to be executed in the background so the main thread remains responsive.

c) Which operations are handled by the thread pool?
- File system operations (fs module)
- Cryptography functions
- DNS lookups
- Compression and decompression
- Some database drivers

-----------------------------------------------------------

4. Worker Threads

a) What are worker threads?
- Worker threads allow developers to run JavaScript code in separate threads.
- Each worker has its own event loop and memory.
- They are used for CPU-intensive tasks.

b) Why are worker threads needed?
- The thread pool is mainly for internal tasks.
- For heavy computations (like image processing, large calculations), worker threads prevent blocking the main thread.
- They improve performance for CPU-bound operations.

c) Difference between thread pool and worker threads

| Thread Pool | Worker Threads |
|------------|----------------|
Used internally by Node.js | Created by developers |
Handles I/O and system tasks | Handles CPU-heavy JavaScript code |
Limited control | Full control over code |
Shared across Node.js | Each worker has its own thread |

--------------------------------------------------------

5. Event Loop Queues

a) Macro Task Queue
- Contains tasks like:
  - setTimeout
  - setInterval
  - setImmediate
  - I/O callbacks
  - These tasks are executed in different phases of the event loop.

b) Micro Task Queue
  - Contains high-priority tasks like:
  - Promise callbacks (then, catch, finally)
  - process.nextTick
  - These tasks run immediately after the current operation.

c) Execution Priority
- Microtasks are always executed before macrotasks.
- Order:
  1. Execute current code
  2. Run Micro Task Queue
  3. Run Macro Task Queue

 d) Examples

**Micro Tasks:**
- Promise.resolve().then(...)
- process.nextTick()

**Macro Tasks:**
- setTimeout(() => {}, 0)
- setInterval()
- setImmediate()
- I/O operations

-----------------------------------------------------------

