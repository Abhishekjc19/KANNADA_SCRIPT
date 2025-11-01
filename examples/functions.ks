namaskara
  // Function to calculate factorial
  karya factorial(n) {
    enadru (n <= 1) {
      return 1;
    }
    return n * factorial(n - 1);
  }
  
  // Function to check if prime
  karya isPrime(n) {
    enadru (n <= 1) {
      return thappu;
    }
    enadru (n <= 3) {
      return sari;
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
  
  // Greet function
  karya greet(name) {
    helu "Namaskara,", name, "! 🙏";
  }
  
  helu "=== Function Examples ===";
  helu "";
  
  // Test factorial
  helu "Factorials:";
  prakriye (i = 1; 5) {
    helu i, "! =", factorial(i);
  }
  
  helu "";
  
  // Test prime check
  helu "Prime numbers from 1 to 20:";
  prakriye (i = 1; 20) {
    enadru (isPrime(i) == sari) {
      helu i;
    }
  }
  
  helu "";
  
  // Test greet
  greet("Karnataka");
  greet("Bengaluru");
  
  helu "";
  helu "Functions are powerful! 💪";
matte sigona
