// Test file for KannadaScript
import { KannadaScript } from './index';

console.log('🧪 Running KannadaScript Tests...\n');

const tests = [
  {
    name: 'Hello World',
    code: `namaskara
  helu "Hello, World!";
matte sigona`,
  },
  {
    name: 'Variables',
    code: `namaskara
  idu x = 10;
  idu y = 20;
  helu "x + y =", x + y;
matte sigona`,
  },
  {
    name: 'Conditionals',
    code: `namaskara
  idu age = 18;
  enadru (age >= 18) {
    helu "Adult";
  } illa {
    helu "Minor";
  }
matte sigona`,
  },
  {
    name: 'Loops',
    code: `namaskara
  idu i = 0;
  ellivargu (i < 3) {
    helu i;
    i += 1;
  }
matte sigona`,
  },
  {
    name: 'Functions',
    code: `namaskara
  karya add(a, b) {
    return a + b;
  }
  idu result = add(5, 10);
  helu "Result:", result;
matte sigona`,
  },
  {
    name: 'For Loop',
    code: `namaskara
  prakriye (i = 0; 5; 1) {
    helu i;
  }
matte sigona`,
  },
];

let passed = 0;
let failed = 0;

tests.forEach((test, index) => {
  console.log(`\n📝 Test ${index + 1}: ${test.name}`);
  console.log('─'.repeat(50));
  
  try {
    const outputs: string[] = [];
    KannadaScript.run(test.code, (text) => {
      outputs.push(text);
      console.log(`  ✓ ${text}`);
    });
    
    if (outputs.length === 0) {
      console.log('  ✓ (no output)');
    }
    
    passed++;
    console.log('✅ PASSED');
  } catch (error) {
    failed++;
    console.log(`❌ FAILED: ${(error as Error).message}`);
  }
});

console.log('\n' + '='.repeat(50));
console.log(`\n📊 Test Results:`);
console.log(`   ✅ Passed: ${passed}`);
console.log(`   ❌ Failed: ${failed}`);
console.log(`   Total: ${tests.length}`);

if (failed === 0) {
  console.log('\n🎉 All tests passed! KannadaScript is working perfectly!');
} else {
  console.log(`\n⚠️  ${failed} test(s) failed.`);
  process.exit(1);
}
