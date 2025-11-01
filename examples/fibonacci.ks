namaskara
  // Fibonacci using recursion
  karya fibonacci(n) {
    enadru (n <= 1) {
      return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
  }
  
  helu "Fibonacci Sequence (first 12 numbers):";
  helu "";
  
  prakriye (i = 0; 12) {
    idu fib = fibonacci(i);
    helu "F(", i, ") =", fib;
  }
  
  helu "";
  helu "Beautiful Fibonacci sequence! ✨";
matte sigona
