export type ParserOperator = string | symbol;

export type ParserResultKey = string | number | symbol;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParserResultValue = any;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParserResult = Record<ParserResultKey, ParserResultValue>;

export type ParserTokenType = "ATOM" | "AND" | "OR" | "LPAREN" | "RPAREN";

export type ParserMapMethod = "parse" | "format";

export type ParserMapKeyFn = (
  key: ParserResultKey,
  operator: ParserOperator,
  method: ParserMapMethod
) => ParserResultKey | null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParserMapKey = Record<ParserResultKey, any> | ParserMapKeyFn;

export type ParserMapValueFn = (
  value: ParserResultValue,
  operator: ParserOperator,
  method: ParserMapMethod
) => ParserResultKey | null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParserMapValue = Record<ParserResultKey, any> | ParserMapValueFn;

export type ParserMapOperatorFn = (
  operator: ParserOperator,
  method: ParserMapMethod
) => ParserOperator | null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ParserMapOperator = Record<ParserOperator, any> | ParserMapOperatorFn;

export type ParserLogicalsOptions = {
  /**
   * The AND operator. Default "AND"
   */
  and: string;

  /**
   * The key for the AND operator. Default "and"
   */
  andKey?: string;

  /**
   * The OR operator. Default "OR"
   */
  or: string;

  /**
   * The key for the OR operator. Default "or"
   */
  orKey?: string;
};

export type ParserGroupsOptions = {
  /**
   * The start of a group. One character please for correct tokenization. Default "("
   */
  start: string;

  /**
   * The end of a group. One character please for correct tokenization. Default ")"
   */
  end: string;
};

export type ParserMapper = {
  operators: Record<ParserOperator, ParserOperator>;

  /**
   * The logical operators. Default { and: "AND", or: "OR" }
   */
  logicals?: ParserLogicalsOptions;
};

export type ParserOptions = {
  /**
   * The logical operators. Default { and: "AND", or: "OR" }
   */
  logicals?: ParserLogicalsOptions;

  /**
   * The groups operators.
   */
  groups?: ParserGroupsOptions;

  /**
   * LEGACY. The separator for the filters. Default ","
   *
   * @deprecated Use `logicals` and `groups` instead.
   */
  separator?: string;

  /**
   * The separator for the groups. Default ";"
   */
  separatorGroups?: string;

  /**
   * The key for the filters. Default "[A-Za-z0-9_]+"
   */
  key?: string;

  /**
   * The value for the filters. Default ".+"
   */
  value?: string;

  /**
   * The operators for the filters. Default ['eq','ne','gt','ge','lt','le','li','nl','in','ni','be','nb','is','ns']
   */
  operators?: ParserOperator[];

  /**
   * The prefix for the operators. Default " "
   */
  operatorPrefix?: string;

  /**
   * The suffix for the operators. Default " "
   */
  operatorSuffix?: string;

  /**
   * The flags for the operators. Default "i" (case insensitive)
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/flags
   */
  operatorFlags?: string;

  /**
   * The operators that need to be parsed as JSON. Default ['in','ni','be','nb']
   */
  operatorsNeedJsonParse?: ParserOperator[];

  /**
   * The mapper for the operators. Default null
   *
   * @deprecated Use `mapOperator` instead.
   */
  mapper?: ParserMapOperator;

  /**
   * The mapper for the operators. Default null
   */
  mapOperator?: ParserMapOperator;

  /**
   * The mapper for the operators inverse. This is used to invert operators on format method. Default null
   */
  mapOperatorInverse?: ParserMapOperator;

  /**
   * The mapper for the keys.
   */
  mapKey?: ParserMapKey;

  /**
   * The mapper for the keys on format method.
   */
  mapKeyFormat?: ParserMapKey;

  /**
   * The mapper for the keys on parse method.
   */
  mapKeyParse?: ParserMapKey;

  /**
   * The mapper for the values. Default null
   */
  mapValue?: ParserMapValue;

  /**
   * The mapper for the values on format method.
   */
  mapValueFormat?: ParserMapValue;

  /**
   * The mapper for the values on parse method.
   */
  mapValueParse?: ParserMapValue;
};

export type ParserToken = {
  type: ParserTokenType;
  items?: ParserToken[];
  obj?: ParserResult;
  text?: string;
  skip?: boolean;
};
