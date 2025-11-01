namaskara
  helu "=== Control Flow Demo ===";
  helu "";
  
  // If-else demonstration
  idu age = 25;
  helu "Age:", age;
  
  enadru (age >= 18) {
    helu "You are an adult";
  } illa andre (age >= 13) {
    helu "You are a teenager";
  } illa {
    helu "You are a child";
  }
  
  helu "";
  helu "=== While Loop ===";
  helu "";
  
  idu count = 0;
  ellivargu (count < 5) {
    helu "Count:", count;
    count += 1;
  }
  
  helu "";
  helu "=== For Loop ===";
  helu "";
  
  helu "Even numbers from 0 to 10:";
  prakriye (i = 0; 10; 2) {
    helu i;
  }
  
  helu "";
  helu "=== Break and Continue ===";
  helu "";
  
  idu i = 0;
  ellivargu (i < 10) {
    i += 1;
    
    enadru (i == 5) {
      helu "Skipping 5...";
      munde nodu;
    }
    
    enadru (i == 8) {
      helu "Breaking at 8...";
      saaku nilsu;
    }
    
    helu "i =", i;
  }
  
  helu "";
  helu "Control flow complete! ✅";
matte sigona
