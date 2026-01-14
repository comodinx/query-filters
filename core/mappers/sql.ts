import { ParserMapper } from "../types";
import * as Op from "../operators";

export const SQL: ParserMapper = {
  operators: {
    [Op.equal]: "=",
    [Op.exactEqual]: "=", // exact equal
    [Op.notEqual]: "!=",
    [Op.greaterThan]: ">",
    [Op.greaterThanOrEqual]: ">=",
    [Op.lessThan]: "<",
    [Op.lessThanOrEqual]: "<=",
    [Op.like]: "like",
    [Op.notLike]: "not like",
    [Op.includes]: "in",
    [Op.notIncludes]: "not in",
    [Op.between]: "between",
    [Op.notBetween]: "not between",
    [Op.isNull]: "is",
    [Op.isNotNull]: "is not"
  },
  logicals: {
    and: "and",
    or: "or"
  }
};
