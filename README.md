# Overview

**GoalMaster CLI** is a simple, interactive **command-line application** designed to help users create, track, and manage their learning goals directly in the terminal.

This project demonstrates my growing skills as a software engineer using **TypeScript**. I built this tool to deepen my understanding of TypeScript syntax, object-oriented programming, recursion, asynchronous functions, and error handling — while creating something practical that supports consistent learning habits.

The program allows users to:
- Add and list their goals  
- Mark goals as completed  
- View their progress summary  
- Simulate saving and loading data asynchronously  
- Handle runtime errors gracefully  

[Software Demo Video](http://youtube.link.goes.here)

# Development Environment

This software was developed using the following tools and technologies:

- **Editor:** Visual Studio Code  
- **Runtime:** Node.js (v18+)  
- **Language:** TypeScript  
- **Libraries:**  
  - `readline` for terminal input  
  - `ts-node` for running TypeScript files directly  
  - `typescript` compiler (`tsc`) for transpilation  


# Useful Websites

These resources were instrumental in helping me understand TypeScript and Node.js CLI programming:

- [TypeScript Official Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Readline Module](https://nodejs.org/api/readline.html)
- [MDN Web Docs – Asynchronous Programming](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous)
- [W3Schools – TypeScript Tutorial](https://www.w3schools.com/typescript/)

# Future Work

Planned enhancements for the project include:

- Adding **data persistence** by saving goals to a JSON file or database  
- Implementing **goal categories** (e.g., Programming, Personal Growth, Career)  
- Adding **search and filter** functionality for goals  
- Improving the **user interface** with color and formatting (e.g., using `chalk` library)  
- Incorporating **unit tests** using Jest for improved reliability  


The program was executed from the command line using:
```bash
ts-node goalmaster.ts
