import {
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
  MemberAccessNode,
  InputStatementNode,
  RuntimeValue,
  NumberValue,
  StringValue,
  BooleanValue,
  NullValue,
  ArrayValue,
  FunctionValue,
  Environment,
} from './types';

export class BreakException extends Error {
  constructor() {
    super('Break statement');
    this.name = 'BreakException';
  }
}

export class ContinueException extends Error {
  constructor() {
    super('Continue statement');
    this.name = 'ContinueException';
  }
}

export class ReturnException extends Error {
  value: RuntimeValue;
  
  constructor(value: RuntimeValue) {
    super('Return statement');
    this.name = 'ReturnException';
    this.value = value;
  }
}

export interface InterpreterOptions {
  output?: (text: string) => void;
  input?: (prompt?: string) => string;
  debug?: boolean;
  stepCallback?: (node: ASTNode, env: Environment) => void;
}

export class Interpreter {
  private globalEnv: Environment;
  private output: (text: string) => void;
  private input: (prompt?: string) => string;
  private debug: boolean;
  private stepCallback?: (node: ASTNode, env: Environment) => void;
  private executionSteps: Array<{ node: ASTNode; env: Environment }> = [];

  constructor(options: InterpreterOptions = {}) {
    this.globalEnv = new Environment();
    this.output = options.output || ((text) => console.log(text));
    this.input = options.input || ((prompt) => {
      throw new Error('Input not supported in this environment');
    });
    this.debug = options.debug || false;
    this.stepCallback = options.stepCallback;
    
    // Register built-in functions
    this.registerBuiltins();
  }

  private registerBuiltins(): void {
    // Math functions
    this.globalEnv.define('sqrt', this.createNativeFunction(Math.sqrt));
    this.globalEnv.define('pow', this.createNativeFunction(Math.pow));
    this.globalEnv.define('floor', this.createNativeFunction(Math.floor));
    this.globalEnv.define('ceil', this.createNativeFunction(Math.ceil));
    this.globalEnv.define('round', this.createNativeFunction(Math.round));
    this.globalEnv.define('abs', this.createNativeFunction(Math.abs));
    this.globalEnv.define('sin', this.createNativeFunction(Math.sin));
    this.globalEnv.define('cos', this.createNativeFunction(Math.cos));
    this.globalEnv.define('tan', this.createNativeFunction(Math.tan));
    
    // String functions
    this.globalEnv.define('length', {
      type: 'function',
      parameters: ['value'],
      body: [],
      closure: this.globalEnv,
    } as FunctionValue);
    
    // Type conversion
    this.globalEnv.define('number', this.createNativeFunction((x: any) => Number(x)));
    this.globalEnv.define('string', this.createNativeFunction((x: any) => String(x)));
  }

  private createNativeFunction(fn: Function): FunctionValue {
    return {
      type: 'function',
      parameters: [],
      body: [],
      closure: this.globalEnv,
    } as FunctionValue;
  }

  run(ast: ProgramNode): void {
    this.executionSteps = [];
    try {
      this.evaluate(ast, this.globalEnv);
    } catch (error) {
      if (error instanceof BreakException || error instanceof ContinueException) {
        throw new Error(`${error.name} outside of loop`);
      }
      if (error instanceof ReturnException) {
        throw new Error('Return statement outside of function');
      }
      throw error;
    }
  }

  getExecutionSteps(): Array<{ node: ASTNode; env: Environment }> {
    return this.executionSteps;
  }

  private evaluate(node: ASTNode, env: Environment): RuntimeValue {
    if (this.debug && this.stepCallback) {
      this.stepCallback(node, env);
      this.executionSteps.push({ node, env });
    }

    switch (node.type) {
      case 'Program':
        return this.evaluateProgram(node as ProgramNode, env);
      case 'VariableDeclaration':
        return this.evaluateVariableDeclaration(node as VariableDeclarationNode, env);
      case 'Assignment':
        return this.evaluateAssignment(node as AssignmentNode, env);
      case 'BinaryExpression':
        return this.evaluateBinaryExpression(node as BinaryExpressionNode, env);
      case 'UnaryExpression':
        return this.evaluateUnaryExpression(node as UnaryExpressionNode, env);
      case 'Literal':
        return this.evaluateLiteral(node as LiteralNode);
      case 'Identifier':
        return this.evaluateIdentifier(node as IdentifierNode, env);
      case 'PrintStatement':
        return this.evaluatePrintStatement(node as PrintStatementNode, env);
      case 'IfStatement':
        return this.evaluateIfStatement(node as IfStatementNode, env);
      case 'WhileLoop':
        return this.evaluateWhileLoop(node as WhileLoopNode, env);
      case 'ForLoop':
        return this.evaluateForLoop(node as ForLoopNode, env);
      case 'FunctionDeclaration':
        return this.evaluateFunctionDeclaration(node as FunctionDeclarationNode, env);
      case 'FunctionCall':
        return this.evaluateFunctionCall(node as FunctionCallNode, env);
      case 'ReturnStatement':
        return this.evaluateReturnStatement(node as ReturnStatementNode, env);
      case 'BreakStatement':
        throw new BreakException();
      case 'ContinueStatement':
        throw new ContinueException();
      case 'ArrayLiteral':
        return this.evaluateArrayLiteral(node as ArrayLiteralNode, env);
      case 'MemberAccess':
        return this.evaluateMemberAccess(node as MemberAccessNode, env);
      case 'InputStatement':
        return this.evaluateInputStatement(node as InputStatementNode, env);
      default:
        throw new Error(`Unknown node type: ${(node as any).type}`);
    }
  }

  private evaluateProgram(node: ProgramNode, env: Environment): RuntimeValue {
    let result: RuntimeValue = { type: 'null', value: null };
    for (const statement of node.body) {
      result = this.evaluate(statement, env);
    }
    return result;
  }

  private evaluateVariableDeclaration(
    node: VariableDeclarationNode,
    env: Environment
  ): RuntimeValue {
    const value = this.evaluate(node.value, env);
    env.define(node.identifier, value);
    return value;
  }

  private evaluateAssignment(node: AssignmentNode, env: Environment): RuntimeValue {
    const value = this.evaluate(node.value, env);
    
    if (node.operator === '=') {
      env.set(node.identifier, value);
      return value;
    }

    // Compound assignments
    const currentValue = env.get(node.identifier);
    if (currentValue.type !== 'number' || value.type !== 'number') {
      throw new Error('Compound assignment requires numeric values');
    }

    let result: number;
    switch (node.operator) {
      case '+=':
        result = currentValue.value + value.value;
        break;
      case '-=':
        result = currentValue.value - value.value;
        break;
      case '*=':
        result = currentValue.value * value.value;
        break;
      case '/=':
        result = currentValue.value / value.value;
        break;
      default:
        throw new Error(`Unknown assignment operator: ${node.operator}`);
    }

    const resultValue: NumberValue = { type: 'number', value: result };
    env.set(node.identifier, resultValue);
    return resultValue;
  }

  private evaluateBinaryExpression(
    node: BinaryExpressionNode,
    env: Environment
  ): RuntimeValue {
    const left = this.evaluate(node.left, env);
    const right = this.evaluate(node.right, env);

    // Arithmetic operations
    if (['+', '-', '*', '/', '%'].includes(node.operator)) {
      // String concatenation
      if (node.operator === '+' && (left.type === 'string' || right.type === 'string')) {
        return {
          type: 'string',
          value: this.toString(left) + this.toString(right),
        };
      }

      if (left.type !== 'number' || right.type !== 'number') {
        throw new Error(`Arithmetic operation requires numeric values`);
      }

      let result: number;
      switch (node.operator) {
        case '+': result = left.value + right.value; break;
        case '-': result = left.value - right.value; break;
        case '*': result = left.value * right.value; break;
        case '/': 
          if (right.value === 0) throw new Error('Division by zero');
          result = left.value / right.value;
          break;
        case '%': result = left.value % right.value; break;
        default: throw new Error(`Unknown operator: ${node.operator}`);
      }

      return { type: 'number', value: result };
    }

    // Comparison operations
    if (['<', '>', '<=', '>='].includes(node.operator)) {
      if (left.type !== 'number' || right.type !== 'number') {
        throw new Error('Comparison requires numeric values');
      }

      let result: boolean;
      switch (node.operator) {
        case '<': result = left.value < right.value; break;
        case '>': result = left.value > right.value; break;
        case '<=': result = left.value <= right.value; break;
        case '>=': result = left.value >= right.value; break;
        default: throw new Error(`Unknown operator: ${node.operator}`);
      }

      return { type: 'boolean', value: result };
    }

    // Equality operations
    if (node.operator === '==' || node.operator === '!=') {
      const equal = this.areEqual(left, right);
      return {
        type: 'boolean',
        value: node.operator === '==' ? equal : !equal,
      };
    }

    // Logical operations
    if (node.operator === '&&' || node.operator === '||') {
      const leftBool = this.isTruthy(left);
      const rightBool = this.isTruthy(right);

      return {
        type: 'boolean',
        value: node.operator === '&&' ? leftBool && rightBool : leftBool || rightBool,
      };
    }

    throw new Error(`Unknown operator: ${node.operator}`);
  }

  private evaluateUnaryExpression(
    node: UnaryExpressionNode,
    env: Environment
  ): RuntimeValue {
    const operand = this.evaluate(node.operand, env);

    if (node.operator === '!') {
      return { type: 'boolean', value: !this.isTruthy(operand) };
    }

    if (node.operator === '-') {
      if (operand.type !== 'number') {
        throw new Error('Unary minus requires numeric value');
      }
      return { type: 'number', value: -operand.value };
    }

    throw new Error(`Unknown unary operator: ${node.operator}`);
  }

  private evaluateLiteral(node: LiteralNode): RuntimeValue {
    switch (node.literalType) {
      case 'number':
        return { type: 'number', value: node.value };
      case 'string':
        return { type: 'string', value: node.value };
      case 'boolean':
        return { type: 'boolean', value: node.value };
      case 'null':
        return { type: 'null', value: null };
      default:
        throw new Error(`Unknown literal type: ${node.literalType}`);
    }
  }

  private evaluateIdentifier(node: IdentifierNode, env: Environment): RuntimeValue {
    return env.get(node.name);
  }

  private evaluatePrintStatement(
    node: PrintStatementNode,
    env: Environment
  ): RuntimeValue {
    const values = node.expressions.map((expr) => {
      const value = this.evaluate(expr, env);
      return this.toString(value);
    });

    this.output(values.join(' '));
    return { type: 'null', value: null };
  }

  private evaluateIfStatement(node: IfStatementNode, env: Environment): RuntimeValue {
    const condition = this.evaluate(node.condition, env);

    if (this.isTruthy(condition)) {
      for (const statement of node.thenBlock) {
        this.evaluate(statement, env);
      }
      return { type: 'null', value: null };
    }

    // Check else if blocks
    for (const elseIf of node.elseIfBlocks) {
      const elseIfCondition = this.evaluate(elseIf.condition, env);
      if (this.isTruthy(elseIfCondition)) {
        for (const statement of elseIf.body) {
          this.evaluate(statement, env);
        }
        return { type: 'null', value: null };
      }
    }

    // Else block
    if (node.elseBlock) {
      for (const statement of node.elseBlock) {
        this.evaluate(statement, env);
      }
    }

    return { type: 'null', value: null };
  }

  private evaluateWhileLoop(node: WhileLoopNode, env: Environment): RuntimeValue {
    while (true) {
      const condition = this.evaluate(node.condition, env);
      if (!this.isTruthy(condition)) break;

      try {
        for (const statement of node.body) {
          this.evaluate(statement, env);
        }
      } catch (error) {
        if (error instanceof BreakException) {
          break;
        }
        if (error instanceof ContinueException) {
          continue;
        }
        throw error;
      }
    }

    return { type: 'null', value: null };
  }

  private evaluateForLoop(node: ForLoopNode, env: Environment): RuntimeValue {
    const loopEnv = new Environment(env);
    
    const start = this.evaluate(node.start, loopEnv);
    const end = this.evaluate(node.end, loopEnv);
    
    if (start.type !== 'number' || end.type !== 'number') {
      throw new Error('For loop bounds must be numbers');
    }
    
    const step = node.step ? this.evaluate(node.step, loopEnv) : { type: 'number', value: 1 };
    if (step.type !== 'number') {
      throw new Error('For loop step must be a number');
    }

    for (let i = start.value; i <= end.value; i += step.value) {
      loopEnv.define(node.variable, { type: 'number', value: i });

      try {
        for (const statement of node.body) {
          this.evaluate(statement, loopEnv);
        }
      } catch (error) {
        if (error instanceof BreakException) {
          break;
        }
        if (error instanceof ContinueException) {
          continue;
        }
        throw error;
      }
    }

    return { type: 'null', value: null };
  }

  private evaluateFunctionDeclaration(
    node: FunctionDeclarationNode,
    env: Environment
  ): RuntimeValue {
    const func: FunctionValue = {
      type: 'function',
      parameters: node.parameters,
      body: node.body,
      closure: env,
    };

    env.define(node.name, func);
    return func;
  }

  private evaluateFunctionCall(node: FunctionCallNode, env: Environment): RuntimeValue {
    const func = env.get(node.name);

    if (func.type !== 'function') {
      throw new Error(`${node.name} is not a function`);
    }

    // Handle built-in functions
    if (func.body.length === 0) {
      return this.callBuiltinFunction(node.name, node.arguments, env);
    }

    // Evaluate arguments
    const args = node.arguments.map((arg) => this.evaluate(arg, env));

    if (args.length !== func.parameters.length) {
      throw new Error(
        `Function ${node.name} expects ${func.parameters.length} arguments, got ${args.length}`
      );
    }

    // Create new environment for function execution
    const funcEnv = new Environment(func.closure);
    for (let i = 0; i < func.parameters.length; i++) {
      funcEnv.define(func.parameters[i], args[i]);
    }

    // Execute function body
    try {
      for (const statement of func.body) {
        this.evaluate(statement, funcEnv);
      }
      return { type: 'null', value: null };
    } catch (error) {
      if (error instanceof ReturnException) {
        return error.value;
      }
      throw error;
    }
  }

  private callBuiltinFunction(
    name: string,
    args: ASTNode[],
    env: Environment
  ): RuntimeValue {
    const evalArgs = args.map((arg) => this.evaluate(arg, env));

    switch (name) {
      case 'sqrt':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.sqrt(evalArgs[0].value) };
      case 'floor':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.floor(evalArgs[0].value) };
      case 'ceil':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.ceil(evalArgs[0].value) };
      case 'round':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.round(evalArgs[0].value) };
      case 'abs':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.abs(evalArgs[0].value) };
      case 'sin':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.sin(evalArgs[0].value) };
      case 'cos':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.cos(evalArgs[0].value) };
      case 'tan':
        if (evalArgs.length !== 1 || evalArgs[0].type !== 'number') {
          throw new Error(`${name} requires one numeric argument`);
        }
        return { type: 'number', value: Math.tan(evalArgs[0].value) };

      case 'pow':
        if (evalArgs.length !== 2 || evalArgs[0].type !== 'number' || evalArgs[1].type !== 'number') {
          throw new Error('pow requires two numeric arguments');
        }
        return {
          type: 'number',
          value: Math.pow(evalArgs[0].value, evalArgs[1].value),
        };

      case 'length':
        if (evalArgs.length !== 1) {
          throw new Error('length requires one argument');
        }
        if (evalArgs[0].type === 'string') {
          return { type: 'number', value: evalArgs[0].value.length };
        }
        if (evalArgs[0].type === 'array') {
          return { type: 'number', value: evalArgs[0].elements.length };
        }
        throw new Error('length requires string or array');

      case 'number':
        if (evalArgs.length !== 1) {
          throw new Error('number requires one argument');
        }
        return { type: 'number', value: Number(this.toString(evalArgs[0])) };

      case 'string':
        if (evalArgs.length !== 1) {
          throw new Error('string requires one argument');
        }
        return { type: 'string', value: this.toString(evalArgs[0]) };

      default:
        throw new Error(`Unknown built-in function: ${name}`);
    }
  }

  private evaluateReturnStatement(
    node: ReturnStatementNode,
    env: Environment
  ): RuntimeValue {
    const value: RuntimeValue = node.value 
      ? this.evaluate(node.value, env) 
      : { type: 'null', value: null } as NullValue;
    throw new ReturnException(value);
  }

  private evaluateArrayLiteral(node: ArrayLiteralNode, env: Environment): RuntimeValue {
    const elements = node.elements.map((elem) => this.evaluate(elem, env));
    return { type: 'array', elements };
  }

  private evaluateMemberAccess(node: MemberAccessNode, env: Environment): RuntimeValue {
    const object = this.evaluate(node.object, env);

    if (object.type === 'array') {
      const index = parseInt(node.property);
      if (isNaN(index)) {
        throw new Error('Array index must be a number');
      }
      if (index < 0 || index >= object.elements.length) {
        return { type: 'null', value: null };
      }
      return object.elements[index];
    }

    if (object.type === 'object') {
      const value = object.properties.get(node.property);
      return value || { type: 'null', value: null };
    }

    throw new Error(`Cannot access member of ${object.type}`);
  }

  private evaluateInputStatement(
    node: InputStatementNode,
    env: Environment
  ): RuntimeValue {
    const prompt = node.prompt ? this.toString(this.evaluate(node.prompt, env)) : undefined;
    const input = this.input(prompt);
    return { type: 'string', value: input };
  }

  private isTruthy(value: RuntimeValue): boolean {
    if (value.type === 'null') return false;
    if (value.type === 'boolean') return value.value;
    if (value.type === 'number') return value.value !== 0;
    if (value.type === 'string') return value.value.length > 0;
    return true;
  }

  private areEqual(left: RuntimeValue, right: RuntimeValue): boolean {
    if (left.type !== right.type) return false;
    if (left.type === 'null') return true;
    if (left.type === 'array' || left.type === 'object' || left.type === 'function') {
      return false; // Object comparison by reference not supported
    }
    return (left as NumberValue | StringValue | BooleanValue).value === 
           (right as NumberValue | StringValue | BooleanValue).value;
  }

  private toString(value: RuntimeValue): string {
    switch (value.type) {
      case 'number':
      case 'string':
      case 'boolean':
        return String(value.value);
      case 'null':
        return 'khali';
      case 'array':
        return '[' + value.elements.map((e) => this.toString(e)).join(', ') + ']';
      case 'object':
        const props = Array.from(value.properties.entries())
          .map(([k, v]) => `${k}: ${this.toString(v)}`)
          .join(', ');
        return '{' + props + '}';
      case 'function':
        return '<function>';
      default:
        return String(value);
    }
  }
}
