// Playground entry point - browser-compatible version
import { Lexer } from '../src/lexer';
import { Parser } from '../src/parser';
import { Interpreter } from '../src/interpreter';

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
        output(`❌ Error: ${(error as Error).message}`);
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
