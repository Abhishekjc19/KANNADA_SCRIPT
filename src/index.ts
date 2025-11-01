import { Lexer } from './lexer';
import { Parser } from './parser';
import { Interpreter } from './interpreter';

export class KannadaScript {
  static run(source: string, output?: (text: string) => void): void {
    try {
      // Lexical analysis
      const lexer = new Lexer(source);
      const tokens = lexer.tokenize();

      // Parsing
      const parser = new Parser(tokens);
      const ast = parser.parse();

      // Interpretation
      const interpreter = new Interpreter({ output });
      interpreter.run(ast);
    } catch (error) {
      if (output) {
        output(`Error: ${(error as Error).message}`);
      } else {
        console.error('Error:', (error as Error).message);
      }
      throw error;
    }
  }

  static compile(source: string): any {
    const lexer = new Lexer(source);
    const tokens = lexer.tokenize();
    const parser = new Parser(tokens);
    return parser.parse();
  }

  static tokenize(source: string): any[] {
    const lexer = new Lexer(source);
    return lexer.tokenize();
  }
}

export { Lexer } from './lexer';
export { Parser } from './parser';
export { Interpreter } from './interpreter';
export * from './types';

// CLI runner
if (require.main === module) {
  const fs = require('fs');
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('Usage: node index.js <filename.ks>');
    console.log('Example: node index.js examples/hello.ks');
    process.exit(1);
  }

  const filename = args[0];
  
  try {
    const source = fs.readFileSync(filename, 'utf-8');
    KannadaScript.run(source);
  } catch (error) {
    console.error('Failed to run file:', (error as Error).message);
    process.exit(1);
  }
}
