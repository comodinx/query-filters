import assert from "node:assert";
import { describe, it } from "node:test";
import { Mappers, Parser, ParserLogicalsOptions } from "../core";

describe("Parser", () => {
  describe("#format", () => {
    it('should return string with key "active", "description", "deleted_at" and "age"', () => {
      const parser = new Parser();
      const result = parser.format({
        active: { eq: 1 },
        description: { li: "%casa" },
        deleted_at: { is: "null" },
        age: { ge: 18 }
      });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1,description li %casa,deleted_at is null,age ge 18");
    });

    it('should return complex string with key "active", "description", "deleted_at" and "age"', () => {
      const parser = new Parser();
      const result = parser.format({
        active: { eq: 1 },
        description: { li: "%casa" },
        OR: [{ deleted_at: { is: "null" } }, { age: { ge: 18 } }]
      });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1,description li %casa,(deleted_at is null|age ge 18)");
    });

    it('should return string when option "and logical separator" is modified', () => {
      const parser = new Parser({
        logicals: {
          ...Parser.defaults.logicals,
          and: "&"
        } as ParserLogicalsOptions
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1&description li %casa");
    });

    it('should return string when option "key" is modified', () => {
      const parser = new Parser({
        key: "[A-Za-z_]+"
      });
      const result = parser.format({ active: { eq: 1 }, description_01: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1");
    });

    it('should return string when option "value" is modified', () => {
      const parser = new Parser({
        value: "\\\d+" // eslint-disable-line no-useless-escape
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1");
    });

    it('should return string when option "operators" is modified', () => {
      const parser = new Parser({
        operators: Parser.defaults.operators!.concat(["my-operator"])
      });
      const result = parser.format({ active: { eq: 1 }, description: { "my-operator": "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1,description my-operator %casa");
    });

    it('should return string when option "operatorPrefix" is modified', () => {
      const parser = new Parser({
        operatorPrefix: "-"
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active-eq 1,description-li %casa");
    });

    it('should return string when option "operatorSuffix" is modified', () => {
      const parser = new Parser({
        operatorSuffix: "-"
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq-1,description li-%casa");
    });

    it('should return string when option "mapKey" is modified', () => {
      const parser = new Parser({
        mapKey: (key) => `${key.toString()}_modified`
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active_modified eq 1,description_modified li %casa");
    });

    it('should return string when option "mapKeyFormat" is modified', () => {
      const parser = new Parser({
        mapKeyFormat: (key) => `${key.toString()}_modified`
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active_modified eq 1,description_modified li %casa");
    });

    it('should return string when option "mapValue" is modified', () => {
      const parser = new Parser({
        mapValue: (value) => `${value}_modified`
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1_modified,description li %casa_modified");
    });

    it('should return string when option "mapValueFormat" is modified', () => {
      const parser = new Parser({
        mapValueFormat: (value) => `${value}_modified`
      });
      const result = parser.format({ active: { eq: 1 }, description: { li: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active eq 1_modified,description li %casa_modified");
    });

    it('should return string when option "mapOperator" is modified', () => {
      const parser = new Parser({
        mapOperator: Mappers.SQL.operators
      });
      const result = parser.format({ active: { "=": 1 }, description: { like: "%casa" } });

      assert.ok(typeof result === "string");
      assert.ok(result === "active ee 1,description li %casa");
    });
  });
});
