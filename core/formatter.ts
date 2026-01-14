import { defaultOptions, methodFormat } from "./constants";
import { isFunction, isObject, isSymbol, each, invert } from "./helpers";
import {
  ParserMapKeyFn,
  ParserMapMethod,
  ParserMapOperatorFn,
  ParserMapValueFn,
  ParserOperator,
  ParserOptions,
  ParserResult,
  ParserResultKey,
  ParserResultValue
} from "./types";

export class Formatter {
  private options: ParserOptions;
  private regexpOperatorPrefix: RegExp;
  private regexpOperatorSuffix: RegExp;
  private regexpFilters: RegExp;

  constructor(options: ParserOptions = {}) {
    this.options = { ...defaultOptions, ...(options || {}) };

    const ops: string[] = [];

    // Compile regexp for operators
    this.options.operators.forEach((operator) =>
      ops.push(
        `${this.options.operatorPrefix}${this.toStringOperator(operator)}${this.options.operatorSuffix}`
      )
    );

    // Instantiate new regexp with key + operators + value
    this.regexpOperatorPrefix = new RegExp(`^${this.options.operatorPrefix}`);
    this.regexpOperatorSuffix = new RegExp(`${this.options.operatorSuffix}$`);
    this.regexpFilters = new RegExp(
      `^(${this.options.key})(${ops.join("|")})(${this.options.value})$`,
      this.options.operatorFlags
    );
  }

  public format(filters: ParserResult): string | undefined {
    if (!filters || !Object.keys(filters).length) {
      return;
    }

    const expr = this.formatNode(filters);

    if (!expr || !expr.length) {
      return;
    }

    return expr;
  }

  private formatNode(node: ParserResult): string | undefined {
    if (!node || !isObject(node)) {
      return;
    }

    const orKeys = this.getOrKeys();
    const andKeys = this.getAndKeys();

    const parts: string[] = [];

    // 1) Plain fields (implicit AND)
    const plain = this.formatPlainObject(node, new Set([...orKeys, ...andKeys]));

    if (plain) {
      parts.push(plain);
    }

    // 2) OR block
    const orArr = this.pickLogicalArray(node, orKeys);

    if (orArr) {
      const orExpr = orArr
        .map((child) => this.formatNode(child))
        .filter(Boolean)
        .join(this.options.logicals.or);

      if (orExpr) {
        parts.push(this.wrapGroup(orExpr));
      }
    }

    // 3) AND block (rare, but supported)
    const andArr = this.pickLogicalArray(node, andKeys);

    if (andArr) {
      const andExpr = andArr
        .map((child) => this.formatNode(child))
        .filter(Boolean)
        .join(this.options.logicals.and ?? this.options.separator);

      if (andExpr) {
        parts.push(andExpr);
      }
    }

    if (!parts.length) {
      return;
    }

    if (parts.length === 1) {
      return parts[0];
    }

    return parts.join(this.options.logicals.and ?? this.options.separator);
  }

  private formatPlainObject(filters: ParserResult, excludeKeys: Set<string>): string | undefined {
    if (!filters || !isObject(filters)) {
      return;
    }

    const symbols = new Set<symbol>([]);

    if (isObject(this.options.mapOperator)) {
      each(this.options.mapOperator, (operator: unknown): void => {
        if (isSymbol(operator)) {
          symbols.add(operator as symbol);
        }
      });
    }

    const parts: string[] = [];

    for (const rawKey of Object.keys(filters)) {
      if (excludeKeys.has(rawKey)) {
        continue;
      }

      const content = filters[rawKey];

      if (!content || !isObject(content)) {
        continue;
      }

      const operatorKeys: (string | symbol)[] = [
        ...Object.getOwnPropertySymbols(content).filter((s) => symbols.has(s)),
        ...Object.keys(content)
      ];

      for (const opKey of operatorKeys) {
        const value = content[opKey];

        if (value === undefined) {
          continue;
        }

        const mappedKey = this.mapKey(rawKey, opKey, methodFormat).toString();
        const mappedOperator = this.toStringOperator(this.mapOperator(opKey, methodFormat));
        const mappedValue = this.mapValue(value, opKey, methodFormat);
        const filter = `${mappedKey}${this.options.operatorPrefix}${mappedOperator}${this.options.operatorSuffix}${mappedValue}`;

        if (this.regexpFilters.test(filter)) {
          parts.push(filter);
        }
      }
    }

    if (!parts.length) {
      return;
    }

    return parts.join(this.options.logicals.and ?? this.options.separator);
  }

  private wrapGroup(expr: string): string {
    return `${this.options.groups.start}${expr}${this.options.groups.end}`;
  }

  private getOrKeys(): string[] {
    const configured = this.options.logicals?.orKey;

    return Array.from(new Set([configured, "or", "OR"].filter(Boolean))) as string[];
  }

  private getAndKeys(): string[] {
    const configured = this.options.logicals?.andKey;

    return Array.from(new Set([configured, "and", "AND"].filter(Boolean))) as string[];
  }

  private pickLogicalArray(node: ParserResult, keys: string[]): ParserResult[] | undefined {
    for (const k of keys) {
      if (Object.prototype.hasOwnProperty.call(node, k)) {
        const v = node[k];

        if (Array.isArray(v)) {
          return v;
        }
      }
    }
  }

  private mapKey(
    key: ParserResultKey,
    operator: ParserOperator,
    method: ParserMapMethod
  ): ParserResultKey {
    let mapper = this.options.mapKey;

    if (!mapper) {
      mapper = this.options.mapKeyFormat;
    }

    if (isFunction(mapper)) {
      return (mapper as ParserMapKeyFn)(key, operator, method);
    }

    if (isObject(mapper)) {
      return mapper[key] ?? key;
    }

    return key;
  }

  private mapValue(
    value: ParserResultValue,
    operator: ParserOperator,
    method: ParserMapMethod
  ): ParserResultValue {
    let mapper = this.options.mapValue;

    if (!mapper) {
      mapper = this.options.mapValueFormat;
    }

    if (isFunction(mapper)) {
      return (mapper as ParserMapValueFn)(value, operator, method);
    }

    if (isObject(mapper)) {
      return mapper[value?.toString?.() ?? value] ?? value;
    }

    if (Array.isArray(value)) {
      return `[${value.join(this.options.separatorGroups)}]`;
    }

    if (isObject(value)) {
      return JSON.stringify(value);
    }

    return value;
  }

  private mapOperator(operator: ParserOperator, method: ParserMapMethod): ParserOperator {
    this.options.mapOperator = this.options.mapOperator || this.options.mapper;

    if (!this.options.mapOperator) {
      return operator;
    }

    if (isFunction(this.options.mapOperator)) {
      return (this.options.mapOperator as ParserMapOperatorFn)(operator, method);
    }

    if (method === methodFormat) {
      if (!this.options.mapOperatorInverse && isObject(this.options.mapOperator)) {
        this.options.mapOperatorInverse = invert(this.options.mapOperator);
      }

      return this.options.mapOperatorInverse?.[operator] || operator;
    }

    return this.options.mapOperator?.[operator] || operator;
  }

  private toStringOperator(operator: ParserOperator): string {
    return (isSymbol(operator) ? Symbol.keyFor(operator as symbol) : operator)
      .toString()
      .trim()
      .toLowerCase()
      .replace(this.regexpOperatorPrefix, "")
      .replace(this.regexpOperatorSuffix, "");
  }
}
