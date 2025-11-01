// Token Types - Enhanced with more features
export enum TokenType {
  // Keywords
  NAMASKARA = 'NAMASKARA',           // Entry point
  MATTE_SIGONA = 'MATTE_SIGONA',     // Program end
  IDU = 'IDU',                        // Variable declaration
  HELU = 'HELU',                      // Print
  ENADRU = 'ENADRU',                  // If
  ILLA_ANDRE = 'ILLA_ANDRE',          // Else if
  ILLA = 'ILLA',                      // Else
  ELLIVARGU = 'ELLIVARGU',            // While loop
  SAAKU_NILSU = 'SAAKU_NILSU',        // Break
  MUNDE_NODU = 'MUNDE_NODU',          // Continue
  KHALI = 'KHALI',                    // Null
  SARI = 'SARI',                      // True
  THAPPU = 'THAPPU',                  // False
  
  // Unique additions
  KARYA = 'KARYA',                    // Function definition
  RETURN = 'RETURN',                  // Return value
  PRAKRIYE = 'PRAKRIYE',              // For loop
  NIMGE = 'NIMGE',                    // Input
  ARRAY = 'ARRAY',                    // Array literal
  OBJECT = 'OBJECT',                  // Object literal
  
  // Literals
  NUMBER = 'NUMBER',
  STRING = 'STRING',
  IDENTIFIER = 'IDENTIFIER',
  
  // Operators
  PLUS = 'PLUS',
  MINUS = 'MINUS',
  MULTIPLY = 'MULTIPLY',
  DIVIDE = 'DIVIDE',
  MODULO = 'MODULO',
  ASSIGN = 'ASSIGN',
  PLUS_ASSIGN = 'PLUS_ASSIGN',
  MINUS_ASSIGN = 'MINUS_ASSIGN',
  MULTIPLY_ASSIGN = 'MULTIPLY_ASSIGN',
  DIVIDE_ASSIGN = 'DIVIDE_ASSIGN',
  EQUAL = 'EQUAL',
  NOT_EQUAL = 'NOT_EQUAL',
  LESS_THAN = 'LESS_THAN',
  GREATER_THAN = 'GREATER_THAN',
  LESS_EQUAL = 'LESS_EQUAL',
  GREATER_EQUAL = 'GREATER_EQUAL',
  AND = 'AND',
  OR = 'OR',
  NOT = 'NOT',
  
  // Delimiters
  LPAREN = 'LPAREN',
  RPAREN = 'RPAREN',
  LBRACE = 'LBRACE',
  RBRACE = 'RBRACE',
  LBRACKET = 'LBRACKET',
  RBRACKET = 'RBRACKET',
  SEMICOLON = 'SEMICOLON',
  COMMA = 'COMMA',
  DOT = 'DOT',
  COLON = 'COLON',
  
  // Special
  COMMENT = 'COMMENT',
  NEWLINE = 'NEWLINE',
  EOF = 'EOF',
}

export interface Token {
  type: TokenType;
  value: string;
  line: number;
  column: number;
}

// AST Node Types
export type ASTNode = 
  | ProgramNode
  | VariableDeclarationNode
  | AssignmentNode
  | BinaryExpressionNode
  | UnaryExpressionNode
  | LiteralNode
  | IdentifierNode
  | PrintStatementNode
  | IfStatementNode
  | WhileLoopNode
  | ForLoopNode
  | FunctionDeclarationNode
  | FunctionCallNode
  | ReturnStatementNode
  | BreakStatementNode
  | ContinueStatementNode
  | ArrayLiteralNode
  | ObjectLiteralNode
  | MemberAccessNode
  | InputStatementNode;

export interface BaseNode {
  type: string;
  line: number;
  column: number;
}

export interface ProgramNode extends BaseNode {
  type: 'Program';
  body: ASTNode[];
}

export interface VariableDeclarationNode extends BaseNode {
  type: 'VariableDeclaration';
  identifier: string;
  value: ASTNode;
}

export interface AssignmentNode extends BaseNode {
  type: 'Assignment';
  identifier: string;
  value: ASTNode;
  operator: string;
}

export interface BinaryExpressionNode extends BaseNode {
  type: 'BinaryExpression';
  operator: string;
  left: ASTNode;
  right: ASTNode;
}

export interface UnaryExpressionNode extends BaseNode {
  type: 'UnaryExpression';
  operator: string;
  operand: ASTNode;
}

export interface LiteralNode extends BaseNode {
  type: 'Literal';
  value: any;
  literalType: 'number' | 'string' | 'boolean' | 'null';
}

export interface IdentifierNode extends BaseNode {
  type: 'Identifier';
  name: string;
}

export interface PrintStatementNode extends BaseNode {
  type: 'PrintStatement';
  expressions: ASTNode[];
}

export interface IfStatementNode extends BaseNode {
  type: 'IfStatement';
  condition: ASTNode;
  thenBlock: ASTNode[];
  elseIfBlocks: Array<{ condition: ASTNode; body: ASTNode[] }>;
  elseBlock: ASTNode[] | null;
}

export interface WhileLoopNode extends BaseNode {
  type: 'WhileLoop';
  condition: ASTNode;
  body: ASTNode[];
}

export interface ForLoopNode extends BaseNode {
  type: 'ForLoop';
  variable: string;
  start: ASTNode;
  end: ASTNode;
  step: ASTNode | null;
  body: ASTNode[];
}

export interface FunctionDeclarationNode extends BaseNode {
  type: 'FunctionDeclaration';
  name: string;
  parameters: string[];
  body: ASTNode[];
}

export interface FunctionCallNode extends BaseNode {
  type: 'FunctionCall';
  name: string;
  arguments: ASTNode[];
}

export interface ReturnStatementNode extends BaseNode {
  type: 'ReturnStatement';
  value: ASTNode | null;
}

export interface BreakStatementNode extends BaseNode {
  type: 'BreakStatement';
}

export interface ContinueStatementNode extends BaseNode {
  type: 'ContinueStatement';
}

export interface ArrayLiteralNode extends BaseNode {
  type: 'ArrayLiteral';
  elements: ASTNode[];
}

export interface ObjectLiteralNode extends BaseNode {
  type: 'ObjectLiteral';
  properties: Map<string, ASTNode>;
}

export interface MemberAccessNode extends BaseNode {
  type: 'MemberAccess';
  object: ASTNode;
  property: string;
  computed: boolean;
}

export interface InputStatementNode extends BaseNode {
  type: 'InputStatement';
  prompt: ASTNode | null;
}

// Runtime Value Types
export type RuntimeValue = 
  | NumberValue
  | StringValue
  | BooleanValue
  | NullValue
  | ArrayValue
  | ObjectValue
  | FunctionValue;

export interface NumberValue {
  type: 'number';
  value: number;
}

export interface StringValue {
  type: 'string';
  value: string;
}

export interface BooleanValue {
  type: 'boolean';
  value: boolean;
}

export interface NullValue {
  type: 'null';
  value: null;
}

export interface ArrayValue {
  type: 'array';
  elements: RuntimeValue[];
}

export interface ObjectValue {
  type: 'object';
  properties: Map<string, RuntimeValue>;
}

export interface FunctionValue {
  type: 'function';
  parameters: string[];
  body: ASTNode[];
  closure: Environment;
}

export class Environment {
  private variables: Map<string, RuntimeValue>;
  private parent: Environment | null;

  constructor(parent: Environment | null = null) {
    this.variables = new Map();
    this.parent = parent;
  }

  define(name: string, value: RuntimeValue): void {
    this.variables.set(name, value);
  }

  get(name: string): RuntimeValue {
    if (this.variables.has(name)) {
      return this.variables.get(name)!;
    }
    if (this.parent) {
      return this.parent.get(name);
    }
    throw new Error(`Undefined variable: ${name}`);
  }

  set(name: string, value: RuntimeValue): void {
    if (this.variables.has(name)) {
      this.variables.set(name, value);
      return;
    }
    if (this.parent) {
      this.parent.set(name, value);
      return;
    }
    throw new Error(`Cannot assign to undefined variable: ${name}`);
  }

  has(name: string): boolean {
    return this.variables.has(name) || (this.parent?.has(name) ?? false);
  }
}
