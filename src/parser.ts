import {
  Token,
  TokenType,
  ASTNode,
  ProgramNode,
  VariableDeclarationNode,
  AssignmentNode,
  BinaryExpressionNode,
  UnaryExpressionNode,
  LiteralNode,
  IdentifierNode,
  PrintStatementNode,
  IfStatementNode,
  WhileLoopNode,
  ForLoopNode,
  FunctionDeclarationNode,
  FunctionCallNode,
  ReturnStatementNode,
  BreakStatementNode,
  ContinueStatementNode,
  ArrayLiteralNode,
  ObjectLiteralNode,
  MemberAccessNode,
  InputStatementNode,
} from './types';

export class Parser {
  private tokens: Token[];
  private position: number = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  parse(): ProgramNode {
    const body: ASTNode[] = [];

    // Skip to namaskara
    while (!this.isAtEnd() && this.current().type !== TokenType.NAMASKARA) {
      this.advance();
    }

    if (this.isAtEnd()) {
      throw new Error('Program must start with "namaskara"');
    }

    this.consume(TokenType.NAMASKARA, 'Expected "namaskara" at program start');

    // Parse program body until "matte sigona"
    while (!this.isAtEnd() && this.current().type !== TokenType.MATTE_SIGONA) {
      const statement = this.parseStatement();
      if (statement) {
        body.push(statement);
      }
    }

    if (!this.check(TokenType.MATTE_SIGONA)) {
      throw new Error('Program must end with "matte sigona"');
    }

    const token = this.tokens[0];
    return {
      type: 'Program',
      body,
      line: token.line,
      column: token.column,
    };
  }

  private parseStatement(): ASTNode | null {
    try {
      // Variable declaration
      if (this.check(TokenType.IDU)) {
        return this.parseVariableDeclaration();
      }

      // Print statement
      if (this.check(TokenType.HELU)) {
        return this.parsePrintStatement();
      }

      // If statement
      if (this.check(TokenType.ENADRU)) {
        return this.parseIfStatement();
      }

      // While loop
      if (this.check(TokenType.ELLIVARGU)) {
        return this.parseWhileLoop();
      }

      // For loop
      if (this.check(TokenType.PRAKRIYE)) {
        return this.parseForLoop();
      }

      // Function declaration
      if (this.check(TokenType.KARYA)) {
        return this.parseFunctionDeclaration();
      }

      // Return statement
      if (this.check(TokenType.RETURN)) {
        return this.parseReturnStatement();
      }

      // Break statement
      if (this.check(TokenType.SAAKU_NILSU)) {
        const token = this.advance();
        this.consumeSemicolonIfPresent();
        return {
          type: 'BreakStatement',
          line: token.line,
          column: token.column,
        };
      }

      // Continue statement
      if (this.check(TokenType.MUNDE_NODU)) {
        const token = this.advance();
        this.consumeSemicolonIfPresent();
        return {
          type: 'ContinueStatement',
          line: token.line,
          column: token.column,
        };
      }

      // Assignment or function call
      if (this.check(TokenType.IDENTIFIER)) {
        return this.parseIdentifierStatement();
      }

      // Skip semicolons
      if (this.check(TokenType.SEMICOLON)) {
        this.advance();
        return null;
      }

      throw new Error(
        `Unexpected token ${this.current().type} at line ${this.current().line}`
      );
    } catch (error) {
      // Error recovery - skip to next statement
      this.synchronize();
      throw error;
    }
  }

  private parseVariableDeclaration(): VariableDeclarationNode {
    const token = this.consume(TokenType.IDU, 'Expected "idu"');
    const identifier = this.consume(TokenType.IDENTIFIER, 'Expected variable name');
    this.consume(TokenType.ASSIGN, 'Expected "=" after variable name');
    const value = this.parseExpression();
    this.consumeSemicolonIfPresent();

    return {
      type: 'VariableDeclaration',
      identifier: identifier.value,
      value,
      line: token.line,
      column: token.column,
    };
  }

  private parsePrintStatement(): PrintStatementNode {
    const token = this.consume(TokenType.HELU, 'Expected "helu"');
    const expressions: ASTNode[] = [];

    expressions.push(this.parseExpression());

    while (this.check(TokenType.COMMA)) {
      this.advance();
      expressions.push(this.parseExpression());
    }

    this.consumeSemicolonIfPresent();

    return {
      type: 'PrintStatement',
      expressions,
      line: token.line,
      column: token.column,
    };
  }

  private parseIfStatement(): IfStatementNode {
    const token = this.consume(TokenType.ENADRU, 'Expected "enadru"');
    this.consume(TokenType.LPAREN, 'Expected "(" after "enadru"');
    const condition = this.parseExpression();
    this.consume(TokenType.RPAREN, 'Expected ")" after condition');
    this.consume(TokenType.LBRACE, 'Expected "{" after condition');

    const thenBlock: ASTNode[] = [];
    while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) thenBlock.push(stmt);
    }
    this.consume(TokenType.RBRACE, 'Expected "}" after if block');

    const elseIfBlocks: Array<{ condition: ASTNode; body: ASTNode[] }> = [];

    // Handle else if blocks
    while (this.check(TokenType.ILLA_ANDRE)) {
      this.advance();
      this.consume(TokenType.LPAREN, 'Expected "(" after "illa andre"');
      const elseIfCondition = this.parseExpression();
      this.consume(TokenType.RPAREN, 'Expected ")" after condition');
      this.consume(TokenType.LBRACE, 'Expected "{" after condition');

      const elseIfBody: ASTNode[] = [];
      while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
        const stmt = this.parseStatement();
        if (stmt) elseIfBody.push(stmt);
      }
      this.consume(TokenType.RBRACE, 'Expected "}" after else if block');

      elseIfBlocks.push({ condition: elseIfCondition, body: elseIfBody });
    }

    // Handle else block
    let elseBlock: ASTNode[] | null = null;
    if (this.check(TokenType.ILLA)) {
      this.advance();
      this.consume(TokenType.LBRACE, 'Expected "{" after "illa"');

      elseBlock = [];
      while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
        const stmt = this.parseStatement();
        if (stmt) elseBlock.push(stmt);
      }
      this.consume(TokenType.RBRACE, 'Expected "}" after else block');
    }

    return {
      type: 'IfStatement',
      condition,
      thenBlock,
      elseIfBlocks,
      elseBlock,
      line: token.line,
      column: token.column,
    };
  }

  private parseWhileLoop(): WhileLoopNode {
    const token = this.consume(TokenType.ELLIVARGU, 'Expected "ellivargu"');
    this.consume(TokenType.LPAREN, 'Expected "(" after "ellivargu"');
    const condition = this.parseExpression();
    this.consume(TokenType.RPAREN, 'Expected ")" after condition');
    this.consume(TokenType.LBRACE, 'Expected "{" after condition');

    const body: ASTNode[] = [];
    while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) body.push(stmt);
    }
    this.consume(TokenType.RBRACE, 'Expected "}" after while loop body');

    return {
      type: 'WhileLoop',
      condition,
      body,
      line: token.line,
      column: token.column,
    };
  }

  private parseForLoop(): ForLoopNode {
    const token = this.consume(TokenType.PRAKRIYE, 'Expected "prakriye"');
    this.consume(TokenType.LPAREN, 'Expected "(" after "prakriye"');
    
    const variable = this.consume(TokenType.IDENTIFIER, 'Expected variable name').value;
    this.consume(TokenType.ASSIGN, 'Expected "=" after variable');
    const start = this.parseExpression();
    this.consume(TokenType.SEMICOLON, 'Expected ";" after start value');
    const end = this.parseExpression();
    
    let step: ASTNode | null = null;
    if (this.check(TokenType.SEMICOLON)) {
      this.advance();
      step = this.parseExpression();
    }
    
    this.consume(TokenType.RPAREN, 'Expected ")" after for loop header');
    this.consume(TokenType.LBRACE, 'Expected "{" after for loop header');

    const body: ASTNode[] = [];
    while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) body.push(stmt);
    }
    this.consume(TokenType.RBRACE, 'Expected "}" after for loop body');

    return {
      type: 'ForLoop',
      variable,
      start,
      end,
      step,
      body,
      line: token.line,
      column: token.column,
    };
  }

  private parseFunctionDeclaration(): FunctionDeclarationNode {
    const token = this.consume(TokenType.KARYA, 'Expected "karya"');
    const name = this.consume(TokenType.IDENTIFIER, 'Expected function name').value;
    this.consume(TokenType.LPAREN, 'Expected "(" after function name');

    const parameters: string[] = [];
    if (!this.check(TokenType.RPAREN)) {
      parameters.push(this.consume(TokenType.IDENTIFIER, 'Expected parameter name').value);
      while (this.check(TokenType.COMMA)) {
        this.advance();
        parameters.push(this.consume(TokenType.IDENTIFIER, 'Expected parameter name').value);
      }
    }

    this.consume(TokenType.RPAREN, 'Expected ")" after parameters');
    this.consume(TokenType.LBRACE, 'Expected "{" after function header');

    const body: ASTNode[] = [];
    while (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
      const stmt = this.parseStatement();
      if (stmt) body.push(stmt);
    }
    this.consume(TokenType.RBRACE, 'Expected "}" after function body');

    return {
      type: 'FunctionDeclaration',
      name,
      parameters,
      body,
      line: token.line,
      column: token.column,
    };
  }

  private parseReturnStatement(): ReturnStatementNode {
    const token = this.consume(TokenType.RETURN, 'Expected "return"');
    
    let value: ASTNode | null = null;
    if (!this.check(TokenType.SEMICOLON) && !this.check(TokenType.RBRACE)) {
      value = this.parseExpression();
    }
    
    this.consumeSemicolonIfPresent();

    return {
      type: 'ReturnStatement',
      value,
      line: token.line,
      column: token.column,
    };
  }

  private parseIdentifierStatement(): ASTNode {
    const token = this.current();
    const identifier = this.advance();

    // Function call
    if (this.check(TokenType.LPAREN)) {
      this.advance();
      const args: ASTNode[] = [];

      if (!this.check(TokenType.RPAREN)) {
        args.push(this.parseExpression());
        while (this.check(TokenType.COMMA)) {
          this.advance();
          args.push(this.parseExpression());
        }
      }

      this.consume(TokenType.RPAREN, 'Expected ")" after arguments');
      this.consumeSemicolonIfPresent();

      return {
        type: 'FunctionCall',
        name: identifier.value,
        arguments: args,
        line: token.line,
        column: token.column,
      };
    }

    // Assignment
    const operators = [
      TokenType.ASSIGN,
      TokenType.PLUS_ASSIGN,
      TokenType.MINUS_ASSIGN,
      TokenType.MULTIPLY_ASSIGN,
      TokenType.DIVIDE_ASSIGN,
    ];

    if (operators.some((op) => this.check(op))) {
      const operator = this.advance();
      const value = this.parseExpression();
      this.consumeSemicolonIfPresent();

      return {
        type: 'Assignment',
        identifier: identifier.value,
        value,
        operator: operator.value,
        line: token.line,
        column: token.column,
      };
    }

    throw new Error(
      `Unexpected token after identifier at line ${token.line}, column ${token.column}`
    );
  }

  private parseExpression(): ASTNode {
    return this.parseLogicalOr();
  }

  private parseLogicalOr(): ASTNode {
    let left = this.parseLogicalAnd();

    while (this.check(TokenType.OR)) {
      const operator = this.advance();
      const right = this.parseLogicalAnd();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseLogicalAnd(): ASTNode {
    let left = this.parseEquality();

    while (this.check(TokenType.AND)) {
      const operator = this.advance();
      const right = this.parseEquality();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseEquality(): ASTNode {
    let left = this.parseComparison();

    while (this.check(TokenType.EQUAL) || this.check(TokenType.NOT_EQUAL)) {
      const operator = this.advance();
      const right = this.parseComparison();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseComparison(): ASTNode {
    let left = this.parseAddition();

    while (
      this.check(TokenType.LESS_THAN) ||
      this.check(TokenType.GREATER_THAN) ||
      this.check(TokenType.LESS_EQUAL) ||
      this.check(TokenType.GREATER_EQUAL)
    ) {
      const operator = this.advance();
      const right = this.parseAddition();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseAddition(): ASTNode {
    let left = this.parseMultiplication();

    while (this.check(TokenType.PLUS) || this.check(TokenType.MINUS)) {
      const operator = this.advance();
      const right = this.parseMultiplication();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseMultiplication(): ASTNode {
    let left = this.parseUnary();

    while (
      this.check(TokenType.MULTIPLY) ||
      this.check(TokenType.DIVIDE) ||
      this.check(TokenType.MODULO)
    ) {
      const operator = this.advance();
      const right = this.parseUnary();
      left = {
        type: 'BinaryExpression',
        operator: operator.value,
        left,
        right,
        line: operator.line,
        column: operator.column,
      };
    }

    return left;
  }

  private parseUnary(): ASTNode {
    if (this.check(TokenType.NOT) || this.check(TokenType.MINUS)) {
      const operator = this.advance();
      const operand = this.parseUnary();
      return {
        type: 'UnaryExpression',
        operator: operator.value,
        operand,
        line: operator.line,
        column: operator.column,
      };
    }

    return this.parsePrimary();
  }

  private parsePrimary(): ASTNode {
    const token = this.current();

    // Literals
    if (this.check(TokenType.NUMBER)) {
      this.advance();
      return {
        type: 'Literal',
        value: parseFloat(token.value),
        literalType: 'number',
        line: token.line,
        column: token.column,
      };
    }

    if (this.check(TokenType.STRING)) {
      this.advance();
      return {
        type: 'Literal',
        value: token.value,
        literalType: 'string',
        line: token.line,
        column: token.column,
      };
    }

    if (this.check(TokenType.SARI)) {
      this.advance();
      return {
        type: 'Literal',
        value: true,
        literalType: 'boolean',
        line: token.line,
        column: token.column,
      };
    }

    if (this.check(TokenType.THAPPU)) {
      this.advance();
      return {
        type: 'Literal',
        value: false,
        literalType: 'boolean',
        line: token.line,
        column: token.column,
      };
    }

    if (this.check(TokenType.KHALI)) {
      this.advance();
      return {
        type: 'Literal',
        value: null,
        literalType: 'null',
        line: token.line,
        column: token.column,
      };
    }

    // Array literal
    if (this.check(TokenType.LBRACKET)) {
      return this.parseArrayLiteral();
    }

    // Grouped expression
    if (this.check(TokenType.LPAREN)) {
      this.advance();
      const expr = this.parseExpression();
      this.consume(TokenType.RPAREN, 'Expected ")" after expression');
      return expr;
    }

    // Input statement
    if (this.check(TokenType.NIMGE)) {
      this.advance();
      let prompt: ASTNode | null = null;
      if (this.check(TokenType.LPAREN)) {
        this.advance();
        if (!this.check(TokenType.RPAREN)) {
          prompt = this.parseExpression();
        }
        this.consume(TokenType.RPAREN, 'Expected ")" after input prompt');
      }
      return {
        type: 'InputStatement',
        prompt,
        line: token.line,
        column: token.column,
      };
    }

    // Identifier or function call
    if (this.check(TokenType.IDENTIFIER)) {
      const identifier = this.advance();

      // Function call in expression
      if (this.check(TokenType.LPAREN)) {
        this.advance();
        const args: ASTNode[] = [];

        if (!this.check(TokenType.RPAREN)) {
          args.push(this.parseExpression());
          while (this.check(TokenType.COMMA)) {
            this.advance();
            args.push(this.parseExpression());
          }
        }

        this.consume(TokenType.RPAREN, 'Expected ")" after arguments');

        return {
          type: 'FunctionCall',
          name: identifier.value,
          arguments: args,
          line: token.line,
          column: token.column,
        };
      }

      // Member access
      if (this.check(TokenType.DOT) || this.check(TokenType.LBRACKET)) {
        let object: ASTNode = {
          type: 'Identifier',
          name: identifier.value,
          line: token.line,
          column: token.column,
        };

        while (this.check(TokenType.DOT) || this.check(TokenType.LBRACKET)) {
          if (this.check(TokenType.DOT)) {
            this.advance();
            const property = this.consume(TokenType.IDENTIFIER, 'Expected property name');
            object = {
              type: 'MemberAccess',
              object,
              property: property.value,
              computed: false,
              line: token.line,
              column: token.column,
            };
          } else {
            this.advance(); // [
            const property = this.parseExpression();
            this.consume(TokenType.RBRACKET, 'Expected "]"');
            
            // Convert property to string if it's an identifier
            const propertyName = property.type === 'Identifier' 
              ? (property as IdentifierNode).name 
              : property.type === 'Literal' 
                ? String((property as LiteralNode).value)
                : '';
            
            object = {
              type: 'MemberAccess',
              object,
              property: propertyName,
              computed: true,
              line: token.line,
              column: token.column,
            };
          }
        }

        return object;
      }

      return {
        type: 'Identifier',
        name: identifier.value,
        line: token.line,
        column: token.column,
      };
    }

    throw new Error(
      `Unexpected token ${token.type} at line ${token.line}, column ${token.column}`
    );
  }

  private parseArrayLiteral(): ArrayLiteralNode {
    const token = this.consume(TokenType.LBRACKET, 'Expected "["');
    const elements: ASTNode[] = [];

    if (!this.check(TokenType.RBRACKET)) {
      elements.push(this.parseExpression());
      while (this.check(TokenType.COMMA)) {
        this.advance();
        if (this.check(TokenType.RBRACKET)) break; // Trailing comma
        elements.push(this.parseExpression());
      }
    }

    this.consume(TokenType.RBRACKET, 'Expected "]"');

    return {
      type: 'ArrayLiteral',
      elements,
      line: token.line,
      column: token.column,
    };
  }

  private current(): Token {
    return this.tokens[this.position];
  }

  private advance(): Token {
    if (!this.isAtEnd()) {
      this.position++;
    }
    return this.tokens[this.position - 1];
  }

  private check(type: TokenType): boolean {
    if (this.isAtEnd()) return false;
    return this.current().type === type;
  }

  private consume(type: TokenType, message: string): Token {
    if (this.check(type)) return this.advance();
    throw new Error(
      `${message} at line ${this.current().line}, column ${this.current().column}`
    );
  }

  private consumeSemicolonIfPresent(): void {
    if (this.check(TokenType.SEMICOLON)) {
      this.advance();
    }
  }

  private isAtEnd(): boolean {
    return this.current().type === TokenType.EOF;
  }

  private synchronize(): void {
    this.advance();

    while (!this.isAtEnd()) {
      if (this.tokens[this.position - 1].type === TokenType.SEMICOLON) return;

      switch (this.current().type) {
        case TokenType.IDU:
        case TokenType.KARYA:
        case TokenType.ENADRU:
        case TokenType.ELLIVARGU:
        case TokenType.HELU:
        case TokenType.RETURN:
          return;
      }

      this.advance();
    }
  }
}
