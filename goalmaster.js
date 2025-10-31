"use strict";
/**
 * GoalMaster CLI
 * Author: Uchenna Onuorah
 * Description: A TypeScript terminal app that helps you manage learning goals.
 * Demonstrates recursion, classes, async functions, exception handling, and lists.
 */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
/** Represents a learning goal */
var Goal = /** @class */ (function () {
    function Goal(title, status) {
        if (status === void 0) { status = "Not Started"; }
        this.title = title;
        this.status = status;
    }
    return Goal;
}());
/** Manages a list of goals and related operations */
var GoalManager = /** @class */ (function () {
    function GoalManager() {
        this.goals = [];
    }
    /** Add a new goal */
    GoalManager.prototype.addGoal = function (title) {
        this.goals.push(new Goal(title));
        console.log("\u2705 Goal added: \"".concat(title, "\""));
    };
    /** List all goals */
    GoalManager.prototype.listGoals = function () {
        if (this.goals.length === 0) {
            console.log("⚠️ No goals yet. Add one to get started!");
            return;
        }
        console.log("\n🎯 Your Goals:");
        this.goals.forEach(function (goal, index) {
            return console.log("".concat(index + 1, ". ").concat(goal.title, " - [").concat(goal.status, "]"));
        });
    };
    /** Mark a goal as completed */
    GoalManager.prototype.markCompleted = function (index) {
        if (index < 1 || index > this.goals.length) {
            console.log("❌ Invalid goal number.");
            return;
        }
        this.goals[index - 1].status = "Completed";
        console.log("\uD83C\uDFC1 Goal \"".concat(this.goals[index - 1].title, "\" marked as completed."));
    };
    /** Recursive function to count completed goals */
    GoalManager.prototype.countCompleted = function (index) {
        if (index === void 0) { index = 0; }
        if (index >= this.goals.length)
            return 0;
        return (this.goals[index].status === "Completed" ? 1 : 0) + this.countCompleted(index + 1);
    };
    /** Display progress summary */
    GoalManager.prototype.showSummary = function () {
        var total = this.goals.length;
        var completed = this.countCompleted();
        var percentage = total > 0 ? ((completed / total) * 100).toFixed(1) : "0";
        console.log("\n\uD83D\uDCCA Progress: ".concat(completed, "/").concat(total, " goals completed (").concat(percentage, "%)"));
    };
    /** Simulate async data saving */
    GoalManager.prototype.saveGoals = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        setTimeout(function () {
                            console.log("💾 Goals saved successfully (simulated).");
                            resolve();
                        }, 1000);
                    })];
            });
        });
    };
    /** Simulate async data loading with error handling */
    GoalManager.prototype.loadGoals = function () {
        return __awaiter(this, void 0, void 0, function () {
            var error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        console.log("📂 Loading goals (simulated)...");
                        return [4 /*yield*/, new Promise(function (resolve, reject) {
                                var success = Math.random() > 0.2; // 80% success rate
                                setTimeout(function () { return (success ? resolve("Done") : reject("File not found")); }, 1000);
                            })];
                    case 1:
                        _a.sent();
                        console.log("✅ Goals loaded successfully!");
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        console.error("⚠️ Error loading goals:", error_1);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return GoalManager;
}());
/** Simple CLI menu for interaction */
var CLI = /** @class */ (function () {
    function CLI() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });
        this.manager = new GoalManager();
    }
    /** Start the CLI loop */
    CLI.prototype.start = function () {
        console.log("\n=== 🧠 Welcome to GoalMaster CLI ===");
        this.showMenu();
    };
    /** Display available commands */
    CLI.prototype.showMenu = function () {
        var _this = this;
        console.log("\nChoose an option:\n1. Add Goal\n2. List Goals\n3. Mark Goal as Completed\n4. Show Progress Summary\n5. Save Goals (Async)\n6. Load Goals (Async)\n7. Exit\n    ");
        this.rl.question("Enter your choice: ", function (choice) { return _this.handleChoice(choice.trim()); });
    };
    /** Handle user menu choice */
    CLI.prototype.handleChoice = function (choice) {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _a = choice;
                        switch (_a) {
                            case "1": return [3 /*break*/, 1];
                            case "2": return [3 /*break*/, 2];
                            case "3": return [3 /*break*/, 3];
                            case "4": return [3 /*break*/, 4];
                            case "5": return [3 /*break*/, 5];
                            case "6": return [3 /*break*/, 7];
                            case "7": return [3 /*break*/, 9];
                        }
                        return [3 /*break*/, 10];
                    case 1:
                        this.rl.question("Enter goal title: ", function (title) {
                            _this.manager.addGoal(title);
                            _this.showMenu();
                        });
                        return [3 /*break*/, 11];
                    case 2:
                        this.manager.listGoals();
                        this.showMenu();
                        return [3 /*break*/, 11];
                    case 3:
                        this.rl.question("Enter goal number to mark complete: ", function (num) {
                            _this.manager.markCompleted(Number(num));
                            _this.showMenu();
                        });
                        return [3 /*break*/, 11];
                    case 4:
                        this.manager.showSummary();
                        this.showMenu();
                        return [3 /*break*/, 11];
                    case 5: return [4 /*yield*/, this.manager.saveGoals()];
                    case 6:
                        _b.sent();
                        this.showMenu();
                        return [3 /*break*/, 11];
                    case 7: return [4 /*yield*/, this.manager.loadGoals()];
                    case 8:
                        _b.sent();
                        this.showMenu();
                        return [3 /*break*/, 11];
                    case 9:
                        console.log("👋 Goodbye! Keep learning and achieving your goals!");
                        this.rl.close();
                        return [3 /*break*/, 11];
                    case 10:
                        console.log("❌ Invalid option. Try again.");
                        this.showMenu();
                        return [3 /*break*/, 11];
                    case 11: return [2 /*return*/];
                }
            });
        });
    };
    return CLI;
}());
// --- MAIN EXECUTION ---
var cli = new CLI();
cli.start();
