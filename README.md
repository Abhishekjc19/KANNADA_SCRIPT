# KannadaScript 2.0

<div align="center">
  <svg width="120" height="80" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="40" fill="#FFD700"/>
    <rect y="40" width="120" height="40" fill="#DC143C"/>
  </svg>
</div>

**ಕನ್ನಡದಲ್ಲಿ ಕೋಡಿಂಗ್** | A modern programming language with Kannada syntax

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)

## ✨ Unique Features

This implementation includes several unique features not found in the original:

1. **🎯 Enhanced Language Features**
   - Function declarations with `karya`
   - For loops with `prakriye`
   - Array support
   - Built-in math functions (sqrt, pow, sin, cos, etc.)
   - Input statements with `nimge`

2. **🎨 Modern Playground**
   - Monaco editor integration (VS Code editor)
   - Dark/Light theme toggle
   - Live code execution
   - Beautiful gradient UI
   - Example code library
   - Real-time output console

3. **🔧 Developer Tools**
   - Full TypeScript implementation
   - Comprehensive error handling
   - AST visualization capability
   - Step-by-step debugging support
   - Modular architecture

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run the web playground
npm run playground
```

## 📝 Language Syntax

### Basic Structure

Every KannadaScript program must start with `namaskara` and end with `matte sigona`:

```kannadascript
namaskara
  // Your code here
matte sigona
```

### Variables

Declare variables using `idu`:

```kannadascript
namaskara
  idu name = "Karnataka";
  idu age = 25;
  idu isActive = sari;  // true
  idu nothing = khali;  // null
matte sigona
```

### Output

Print to console using `helu`:

```kannadascript
namaskara
  helu "Hello, World!";
  idu x = 42;
  helu "The answer is:", x;
matte sigona
```

### Conditionals

```kannadascript
namaskara
  idu age = 18;
  
  enadru (age >= 18) {
    helu "Adult";
  } illa andre (age >= 13) {
    helu "Teenager";
  } illa {
    helu "Child";
  }
matte sigona
```

### While Loops

```kannadascript
namaskara
  idu count = 0;
  
  ellivargu (count < 5) {
    helu count;
    count += 1;
    
    enadru (count == 3) {
      munde nodu;  // continue
    }
  }
matte sigona
```

### For Loops (Unique Feature!)

```kannadascript
namaskara
  // prakriye (variable = start; end; step)
  prakriye (i = 0; 10; 2) {
    helu i;  // Prints 0, 2, 4, 6, 8, 10
  }
matte sigona
```

### Functions (Unique Feature!)

```kannadascript
namaskara
  karya add(a, b) {
    return a + b;
  }
  
  karya greet(name) {
    helu "Namaskara,", name, "!";
  }
  
  idu sum = add(10, 20);
  helu "Sum:", sum;
  
  greet("Karnataka");
matte sigona
```

### Arrays (Unique Feature!)

```kannadascript
namaskara
  idu numbers = [1, 2, 3, 4, 5];
  helu numbers[0];  // Prints 1
  helu numbers[4];  // Prints 5
  
  idu fruits = ["Apple", "Banana", "Mango"];
  helu fruits[1];  // Prints "Banana"
matte sigona
```

### Built-in Functions (Unique Feature!)

```kannadascript
namaskara
  idu x = 16;
  helu sqrt(x);      // 4
  helu pow(2, 8);    // 256
  helu abs(-42);     // 42
  helu floor(3.7);   // 3
  helu ceil(3.2);    // 4
  helu round(3.5);   // 4
matte sigona
```

## 🎮 Playground Features

1. **Monaco Editor** - Professional code editor with syntax highlighting
2. **Theme Toggle** - Switch between light and dark themes
3. **Example Library** - Quick access to common code patterns
4. **Live Execution** - Run code instantly and see output
5. **Error Display** - Clear error messages with line numbers

## 🏗️ Project Structure

```
kannada_script/
├── src/
│   ├── types.ts          # Type definitions and AST nodes
│   ├── lexer.ts          # Tokenizer
│   ├── parser.ts         # Parser (generates AST)
│   ├── interpreter.ts    # Runtime engine
│   └── index.ts          # Main entry point
├── playground/
│   ├── index.html        # Web playground UI
│   └── playground.ts     # Browser-compatible wrapper
├── examples/             # Example programs
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔥 Advanced Examples

### Fibonacci Sequence

```kannadascript
namaskara
  karya fibonacci(n) {
    enadru (n <= 1) {
      return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  
  prakriye (i = 0; 10) {
    helu "F(", i, ") =", fibonacci(i);
  }
matte sigona
```

### Factorial

```kannadascript
namaskara
  karya factorial(n) {
    enadru (n <= 1) {
      return 1;
    }
    return n * factorial(n - 1);
  }
  
  helu "5! =", factorial(5);  // 120
matte sigona
```

## 🎯 Keywords Reference

| Keyword | Meaning | Usage |
|---------|---------|-------|
| `namaskara` | Program start | Entry point |
| `matte sigona` | Program end | Exit point |
| `idu` | Variable declaration | `idu x = 10;` |
| `helu` | Print/Output | `helu "Hello";` |
| `enadru` | If | Conditional |
| `illa andre` | Else if | Conditional |
| `illa` | Else | Conditional |
| `ellivargu` | While loop | Loop |
| `prakriye` | For loop | Loop |
| `karya` | Function | Function declaration |
| `return` | Return value | Function return |
| `saaku nilsu` | Break | Exit loop |
| `munde nodu` | Continue | Skip iteration |
| `sari` | True | Boolean |
| `thappu` | False | Boolean |
| `khali` | Null | Null value |
| `nimge` | Input | Get user input |

## 🛠️ Development

```bash
# Watch mode for development
npm run dev

# Build for production
npm run build

# Run a KannadaScript file
npm start examples/hello.ks

# Start web playground
npm run playground
```

## 📚 Creating .ks Files

Create a file with `.ks` extension:

```kannadascript
// hello.ks
namaskara
  helu "Namaskara, Karnataka! 🕉️";
matte sigona
```

Run it:
```bash
node dist/index.js hello.ks
```

## 🌟 What Makes This Unique?

1. **Modern Architecture** - Built with TypeScript, fully typed
2. **Extended Features** - Functions, for loops, arrays, built-in functions
3. **Beautiful Playground** - Professional-grade web interface
4. **Error Handling** - Comprehensive error messages
5. **Extensible** - Easy to add new features
6. **Well-Documented** - Clear code structure and comments

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new language features
- Improve error messages
- Add more built-in functions
- Enhance the playground UI
- Write documentation

## 📄 License

MIT License - feel free to use this project for learning and development!

## 🙏 Credits

Inspired by the original KannadaScript, reimagined with modern features and architecture.

**Made with ❤️ for the Kannada programming community**

---

**Jai Karnataka! 🎉**
