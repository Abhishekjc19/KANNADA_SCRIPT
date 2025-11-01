import { Token, TokenType } from './types';

export class Lexer {
  private source: string;
  private position: number = 0;
  private line: number = 1;
  private column: number = 1;
  private tokens: Token[] = [];

  // Enhanced keyword map with unique additions
  private keywords: Map<string, TokenType> = new Map([
    ['namaskara', TokenType.NAMASKARA],
    ['matte', TokenType.MATTE_SIGONA], // Will handle "matte sigona"
    ['idu', TokenType.IDU],
    ['helu', TokenType.HELU],
    ['enadru', TokenType.ENADRU],
    ['illa', TokenType.ILLA],
    ['ellivargu', TokenType.ELLIVARGU],
    ['saaku', TokenType.SAAKU_NILSU], // Will handle "saaku nilsu"
    ['munde', TokenType.MUNDE_NODU], // Will handle "munde nodu"
    ['khali', TokenType.KHALI],
    ['sari', TokenType.SARI],
    ['thappu', TokenType.THAPPU],
    // Unique additions
    ['karya', TokenType.KARYA],
    ['return', TokenType.RETURN],
    ['prakriye', TokenType.PRAKRIYE],
    ['nimge', TokenType.NIMGE],
  ]);

  constructor(source: string) {
    this.source = source;
  }

  tokenize(): Token[] {
    while (this.position < this.source.length) {
      const char = this.current();

      // Skip whitespace (except newlines)
      if (char === ' ' || char === '\t' || char === '\r') {
        this.advance();
        continue;
      }

      // Handle newlines
      if (char === '\n') {
        this.advance();
        this.line++;
        this.column = 1;
        continue;
      }

      // Comments (// style)
      if (char === '/' && this.peek() === '/') {
        this.skipComment();
        continue;
      }

      // Multi-line comments (/* */)
      if (char === '/' && this.peek() === '*') {
        this.skipMultiLineComment();
        continue;
      }

      // String literals
      if (char === '"' || char === "'") {
        this.tokenizeString(char);
        continue;
      }

      // Numbers
      if (this.isDigit(char)) {
        this.tokenizeNumber();
        continue;
      }

      // Identifiers and keywords
      if (this.isAlpha(char)) {
        this.tokenizeIdentifier();
        continue;
      }

      // Operators and delimiters
      if (this.tokenizeOperatorOrDelimiter()) {
        continue;
      }

      throw new Error(
        `Unexpected character '${char}' at line ${this.line}, column ${this.column}`
      );
    }

    this.addToken(TokenType.EOF, '');
    return this.tokens;
  }

  private current(): string {
    return this.source[this.position];
  }

  private peek(offset: number = 1): string {
    return this.source[this.position + offset];
  }

  private advance(): string {
    const char = this.current();
    this.position++;
    this.column++;
    return char;
  }

  private addToken(type: TokenType, value: string): void {
    this.tokens.push({
      type,
      value,
      line: this.line,
      column: this.column - value.length,
    });
  }

  private isDigit(char: string): boolean {
    return /[0-9]/.test(char);
  }

  private isAlpha(char: string): boolean {
    return /[a-zA-Z_]/.test(char);
  }

  private isAlphaNumeric(char: string): boolean {
    return this.isAlpha(char) || this.isDigit(char);
  }

  private skipComment(): void {
    while (this.position < this.source.length && this.current() !== '\n') {
      this.advance();
    }
  }

  private skipMultiLineComment(): void {
    this.advance(); // /
    this.advance(); // *

    while (this.position < this.source.length - 1) {
      if (this.current() === '*' && this.peek() === '/') {
        this.advance(); // *
        this.advance(); // /
        return;
      }
      if (this.current() === '\n') {
        this.line++;
        this.column = 0;
      }
      this.advance();
    }

    throw new Error(`Unterminated multi-line comment starting at line ${this.line}`);
  }

  private tokenizeString(quote: string): void {
    const startColumn = this.column;
    this.advance(); // Skip opening quote

    let value = '';
    while (this.position < this.source.length && this.current() !== quote) {
      if (this.current() === '\\') {
        this.advance();
        const escapeChar = this.current();
        switch (escapeChar) {
          case 'n': value += '\n'; break;
          case 't': value += '\t'; break;
          case 'r': value += '\r'; break;
          case '\\': value += '\\'; break;
          case quote: value += quote; break;
          default: value += escapeChar;
        }
        this.advance();
      } else {
        if (this.current() === '\n') {
          throw new Error(`Unterminated string at line ${this.line}`);
        }
        value += this.advance();
      }
    }

    if (this.position >= this.source.length) {
      throw new Error(`Unterminated string at line ${this.line}`);
    }

    this.advance(); // Skip closing quote
    this.addToken(TokenType.STRING, value);
  }

  private tokenizeNumber(): void {
    let value = '';
    while (this.position < this.source.length && this.isDigit(this.current())) {
      value += this.advance();
    }

    // Handle decimal numbers
    if (this.position < this.source.length && this.current() === '.' && 
        this.position + 1 < this.source.length && this.isDigit(this.peek())) {
      value += this.advance(); // Add decimal point
      while (this.position < this.source.length && this.isDigit(this.current())) {
        value += this.advance();
      }
    }

    this.addToken(TokenType.NUMBER, value);
  }

  private tokenizeIdentifier(): void {
    let value = '';
    const startColumn = this.column;

    while (this.position < this.source.length && this.isAlphaNumeric(this.current())) {
      value += this.advance();
    }

    // Handle multi-word keywords
    if (value === 'matte' && this.peekWord() === 'sigona') {
      this.skipWhitespace();
      while (this.position < this.source.length && this.isAlphaNumeric(this.current())) {
        value += this.advance();
      }
      this.addToken(TokenType.MATTE_SIGONA, 'matte sigona');
      return;
    }

    if (value === 'illa' && this.peekWord() === 'andre') {
      this.skipWhitespace();
      while (this.position < this.source.length && this.isAlphaNumeric(this.current())) {
        value += this.advance();
      }
      this.addToken(TokenType.ILLA_ANDRE, 'illa andre');
      return;
    }

    if (value === 'saaku' && this.peekWord() === 'nilsu') {
      this.skipWhitespace();
      while (this.position < this.source.length && this.isAlphaNumeric(this.current())) {
        value += this.advance();
      }
      this.addToken(TokenType.SAAKU_NILSU, 'saaku nilsu');
      return;
    }

    if (value === 'munde' && this.peekWord() === 'nodu') {
      this.skipWhitespace();
      while (this.position < this.source.length && this.isAlphaNumeric(this.current())) {
        value += this.advance();
      }
      this.addToken(TokenType.MUNDE_NODU, 'munde nodu');
      return;
    }

    const tokenType = this.keywords.get(value) || TokenType.IDENTIFIER;
    this.addToken(tokenType, value);
  }

  private peekWord(): string {
    let i = this.position;
    while (i < this.source.length && (this.source[i] === ' ' || this.source[i] === '\t')) {
      i++;
    }
    let word = '';
    while (i < this.source.length && this.isAlphaNumeric(this.source[i])) {
      word += this.source[i++];
    }
    return word;
  }

  private skipWhitespace(): void {
    while (this.position < this.source.length && 
           (this.current() === ' ' || this.current() === '\t')) {
      this.advance();
    }
  }

  private tokenizeOperatorOrDelimiter(): boolean {
    const char = this.current();
    const next = this.peek();

    // Two-character operators
    if (char === '+' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.PLUS_ASSIGN, '+=');
      return true;
    }
    if (char === '-' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.MINUS_ASSIGN, '-=');
      return true;
    }
    if (char === '*' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.MULTIPLY_ASSIGN, '*=');
      return true;
    }
    if (char === '/' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.DIVIDE_ASSIGN, '/=');
      return true;
    }
    if (char === '=' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.EQUAL, '==');
      return true;
    }
    if (char === '!' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.NOT_EQUAL, '!=');
      return true;
    }
    if (char === '<' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.LESS_EQUAL, '<=');
      return true;
    }
    if (char === '>' && next === '=') {
      this.advance();
      this.advance();
      this.addToken(TokenType.GREATER_EQUAL, '>=');
      return true;
    }
    if (char === '&' && next === '&') {
      this.advance();
      this.advance();
      this.addToken(TokenType.AND, '&&');
      return true;
    }
    if (char === '|' && next === '|') {
      this.advance();
      this.advance();
      this.addToken(TokenType.OR, '||');
      return true;
    }

    // Single-character operators and delimiters
    const singleChar: { [key: string]: TokenType } = {
      '+': TokenType.PLUS,
      '-': TokenType.MINUS,
      '*': TokenType.MULTIPLY,
      '/': TokenType.DIVIDE,
      '%': TokenType.MODULO,
      '=': TokenType.ASSIGN,
      '<': TokenType.LESS_THAN,
      '>': TokenType.GREATER_THAN,
      '!': TokenType.NOT,
      '(': TokenType.LPAREN,
      ')': TokenType.RPAREN,
      '{': TokenType.LBRACE,
      '}': TokenType.RBRACE,
      '[': TokenType.LBRACKET,
      ']': TokenType.RBRACKET,
      ';': TokenType.SEMICOLON,
      ',': TokenType.COMMA,
      '.': TokenType.DOT,
      ':': TokenType.COLON,
    };

    if (char in singleChar) {
      this.advance();
      this.addToken(singleChar[char], char);
      return true;
    }

    return false;
  }
}
