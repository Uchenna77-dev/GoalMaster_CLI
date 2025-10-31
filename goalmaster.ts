/**
 * GoalMaster CLI
 * Author: Uchenna Onuorah
 * Description: A TypeScript terminal app that helps you manage learning goals.
 * Demonstrates recursion, classes, async functions, exception handling, and lists.
 */

import * as readline from "readline";

/** Represents a learning goal */
class Goal {
  constructor(public title: string, public status: "Not Started" | "In Progress" | "Completed" = "Not Started") {}
}

/** Manages a list of goals and related operations */
class GoalManager {
  private goals: Goal[] = [];

  /** Add a new goal */
  addGoal(title: string): void {
    this.goals.push(new Goal(title));
    console.log(`✅ Goal added: "${title}"`);
  }

  /** List all goals */
  listGoals(): void {
    if (this.goals.length === 0) {
      console.log(" No goals yet. Add one to get started!");
      return;
    }

    console.log("\n🎯 Your Goals:");
    this.goals.forEach((goal, index) =>
      console.log(`${index + 1}. ${goal.title} - [${goal.status}]`)
    );
  }

  /** Mark a goal as completed */
  markCompleted(index: number): void {
    if (index < 1 || index > this.goals.length) {
      console.log(" Invalid goal number.");
      return;
    }
    this.goals[index - 1].status = "Completed";
    console.log(`🏁 Goal "${this.goals[index - 1].title}" marked as completed.`);
  }

  /** Recursive function to count completed goals */
  countCompleted(index = 0): number {
    if (index >= this.goals.length) return 0;
    return (this.goals[index].status === "Completed" ? 1 : 0) + this.countCompleted(index + 1);
  }

  /** Display progress summary */
  showSummary(): void {
    const total = this.goals.length;
    const completed = this.countCompleted();
    const percentage = total > 0 ? ((completed / total) * 100).toFixed(1) : "0";
    console.log(`\n Progress: ${completed}/${total} goals completed (${percentage}%)`);
  }

  /** Simulate async data saving */
  async saveGoals(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(" Goals saved successfully (simulated).");
        resolve();
      }, 1000);
    });
  }

  /** Simulate async data loading with error handling */
  async loadGoals(): Promise<void> {
    try {
      console.log("📂 Loading goals (simulated)...");
      await new Promise((resolve, reject) => {
        const success = Math.random() > 0.2; // 80% success rate
        setTimeout(() => (success ? resolve("Done") : reject("File not found")), 1000);
      });
      console.log("✅ Goals loaded successfully!");
    } catch (error) {
      console.error("⚠️ Error loading goals:", error);
    }
  }
}

/** Simple CLI menu for interaction */
class CLI {
  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  private manager = new GoalManager();

  /** Start the CLI loop */
  start(): void {
    console.log("\n=== 🧠 Welcome to GoalMaster CLI ===");
    this.showMenu();
  }

  /** Display available commands */
  showMenu(): void {
    console.log(`
Choose an option:
1. Add Goal
2. List Goals
3. Mark Goal as Completed
4. Show Progress Summary
5. Save Goals (Async)
6. Load Goals (Async)
7. Exit
    `);

    this.rl.question("Enter your choice: ", (choice) => this.handleChoice(choice.trim()));
  }

  /** Handle user menu choice */
  async handleChoice(choice: string): Promise<void> {
    switch (choice) {
      case "1":
        this.rl.question("Enter goal title: ", (title) => {
          this.manager.addGoal(title);
          this.showMenu();
        });
        break;
      case "2":
        this.manager.listGoals();
        this.showMenu();
        break;
      case "3":
        this.rl.question("Enter goal number to mark complete: ", (num) => {
          this.manager.markCompleted(Number(num));
          this.showMenu();
        });
        break;
      case "4":
        this.manager.showSummary();
        this.showMenu();
        break;
      case "5":
        await this.manager.saveGoals();
        this.showMenu();
        break;
      case "6":
        await this.manager.loadGoals();
        this.showMenu();
        break;
      case "7":
        console.log("👋 Goodbye! Keep learning and achieving your goals!");
        this.rl.close();
        break;
      default:
        console.log(" Invalid option. Try again.");
        this.showMenu();
        break;
    }
  }
}

// --- MAIN EXECUTION ---
const cli = new CLI();
cli.start();