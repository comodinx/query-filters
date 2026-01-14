import { ParserMapMethod, ParserOptions } from "types";
import * as Op from "./operators";

export const defaultOptions: ParserOptions = {
  logicals: {
    and: ",",
    or: "|"
  },
  groups: {
    start: "(",
    end: ")"
  },
  separator: ",",
  separatorGroups: ";",
  key: "[A-Za-z0-9_]+",
  value: ".+",

  // Operators configuration
  operatorPrefix: " ",
  operatorSuffix: " ",
  operatorFlags: "i",
  operators: [
    Op.equal,
    Op.exactEqual,
    Op.notEqual,
    Op.greaterThan,
    Op.greaterThanOrEqual,
    Op.lessThan,
    Op.lessThanOrEqual,
    Op.like,
    Op.notLike,
    Op.includes,
    Op.notIncludes,
    Op.between,
    Op.notBetween,
    Op.isNull,
    Op.isNotNull
  ],
  operatorsNeedJsonParse: [Op.includes, Op.notIncludes, Op.between, Op.notBetween]
};

export const methodParse: ParserMapMethod = "parse";
export const methodFormat: ParserMapMethod = "format";
