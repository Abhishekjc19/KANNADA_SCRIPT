# 🚀 Quick Start Guide - KannadaScript 2.0

## What is KannadaScript?

KannadaScript is a unique programming language that uses Kannada words for coding. Perfect for:
- Learning programming in your native language
- Teaching coding concepts in Kannada
- Creating a connection between technology and Kannada culture

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation
```bash
# Clone or download the project
cd kannada_script

# Install dependencies
npm install

# Build the project
npm run build
```

## Running Your First Program

### Method 1: Using the Web Playground (Recommended)
```bash
npm run playground
```
This will open a beautiful web interface at `http://localhost:3000` where you can:
- Write code with syntax highlighting
- Run code instantly
- See output in real-time
- Try example programs
- Toggle between light/dark themes

### Method 2: Using Command Line
Create a file `hello.ks`:
```kannadascript
namaskara
  helu "Namaskara, World! 🕉️";
matte sigona
```

Run it:
```bash
npm start hello.ks
```

## Your First Programs

### 1. Hello World
```kannadascript
namaskara
  helu "Hello, Karnataka! 🎉";
matte sigona
```

### 2. Variables & Math
```kannadascript
namaskara
  idu age = 25;
  idu name = "Ravi";
  
  helu "Name:", name;
  helu "Age:", age;
  
  idu nextYear = age + 1;
  helu "Next year:", nextYear;
matte sigona
```

### 3. Conditionals
```kannadascript
namaskara
  idu score = 85;
  
  enadru (score >= 90) {
    helu "Grade: A";
  } illa andre (score >= 80) {
    helu "Grade: B";
  } illa andre (score >= 70) {
    helu "Grade: C";
  } illa {
    helu "Grade: F";
  }
matte sigona
```

### 4. Loops
```kannadascript
namaskara
  // While loop
  idu count = 0;
  ellivargu (count < 5) {
    helu "Count:", count;
    count += 1;
  }
  
  // For loop (unique to our version!)
  helu "Even numbers:";
  prakriye (i = 0; 10; 2) {
    helu i;
  }
matte sigona
```

### 5. Functions
```kannadascript
namaskara
  karya square(x) {
    return x * x;
  }
  
  karya greet(name) {
    helu "Namaskara,", name, "!";
  }
  
  helu "5 squared is:", square(5);
  greet("Bengaluru");
matte sigona
```

### 6. Arrays
```kannadascript
namaskara
  idu fruits = ["Apple", "Banana", "Mango", "Orange"];
  
  helu "First fruit:", fruits[0];
  helu "Second fruit:", fruits[1];
  
  idu numbers = [10, 20, 30, 40, 50];
  helu "Sum:", numbers[0] + numbers[1];
matte sigona
```

## Common Patterns

### Pattern 1: Counter Loop
```kannadascript
namaskara
  prakriye (i = 1; 10) {
    helu "Number:", i;
  }
matte sigona
```

### Pattern 2: Factorial
```kannadascript
namaskara
  karya factorial(n) {
    enadru (n <= 1) {
      return 1;
    }
    return n * factorial(n - 1);
  }
  
  helu "5! =", factorial(5);  // Output: 120
matte sigona
```

### Pattern 3: Find Maximum
```kannadascript
namaskara
  karya max(a, b) {
    enadru (a > b) {
      return a;
    } illa {
      return b;
    }
  }
  
  helu "Max of 10 and 20:", max(10, 20);
matte sigona
```

## Built-in Functions

KannadaScript comes with powerful math functions:

```kannadascript
namaskara
  helu "Square root of 16:", sqrt(16);      // 4
  helu "2 to power 8:", pow(2, 8);          // 256
  helu "Absolute of -42:", abs(-42);        // 42
  helu "Floor of 3.7:", floor(3.7);         // 3
  helu "Ceiling of 3.2:", ceil(3.2);        // 4
  helu "Round 3.5:", round(3.5);            // 4
  helu "Sin of 0:", sin(0);                 // 0
  helu "Cos of 0:", cos(0);                 // 1
matte sigona
```

## Debugging Tips

### 1. Check Program Structure
- Always start with `namaskara`
- Always end with `matte sigona`
- Use proper indentation for readability

### 2. Common Errors
```kannadascript
// ❌ Wrong - Missing namaskara
helu "Hello";

// ✅ Correct
namaskara
  helu "Hello";
matte sigona
```

### 3. Print Debug Info
```kannadascript
namaskara
  idu x = 10;
  helu "Debug: x =", x;  // Print variable values
  
  enadru (x > 5) {
    helu "Debug: Inside if block";
  }
matte sigona
```

## Next Steps

1. **Explore Examples**: Check the `examples/` folder for more programs
2. **Try the Playground**: Use `npm run playground` for interactive coding
3. **Build Something**: Create your own programs!
4. **Read Documentation**: Check `README.md` for complete language reference

## Example Projects to Try

### Project 1: Temperature Converter
```kannadascript
namaskara
  karya celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
  }
  
  helu "0°C =", celsiusToFahrenheit(0), "°F";
  helu "100°C =", celsiusToFahrenheit(100), "°F";
matte sigona
```

### Project 2: Sum of Array
```kannadascript
namaskara
  idu numbers = [1, 2, 3, 4, 5];
  idu sum = 0;
  idu i = 0;
  
  ellivargu (i < 5) {
    sum += numbers[i];
    i += 1;
  }
  
  helu "Sum of array:", sum;
matte sigona
```

### Project 3: Prime Number Checker
```kannadascript
namaskara
  karya isPrime(n) {
    enadru (n <= 1) {
      return thappu;
    }
    
    idu i = 2;
    ellivargu (i * i <= n) {
      enadru (n % i == 0) {
        return thappu;
      }
      i += 1;
    }
    
    return sari;
  }
  
  prakriye (num = 1; 20) {
    enadru (isPrime(num) == sari) {
      helu num, "is prime";
    }
  }
matte sigona
```

## Need Help?

- Check `README.md` for complete documentation
- Look at examples in `examples/` folder
- Try the interactive playground for instant feedback
- All syntax errors show line numbers for easy debugging

## Keyboard Shortcuts (Playground)

- **Ctrl/Cmd + Enter**: Run code
- **Ctrl/Cmd + /**: Toggle comment
- **Ctrl/Cmd + Z**: Undo
- **Ctrl/Cmd + Shift + Z**: Redo

---

**Happy Coding in Kannada! ಕೋಡಿಂಗ್ ಮಾಡಿ, ಕಲಿಯಿರಿ! 🚀**
