"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.methodFormat = exports.methodParse = exports.defaultOptions = void 0;
const Op = __importStar(require("./operators"));
exports.defaultOptions = {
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
exports.methodParse = "parse";
exports.methodFormat = "format";
