import assert from "node:assert";
import { describe, it } from "node:test";
import { Parser, Mappers, isObject, ParserLogicalsOptions } from "../core";

describe("Parser", () => {
  describe("#parse", () => {
    it('should return object with key "active", "description" and "deleted_at"', () => {
      const parser = new Parser();
      const result = parser.parse("active eq 1,description li %casa,deleted_at is null");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.li === "%casa");
      assert.ok(result?.deleted_at?.is === "null");
    });

    it('should return object with key "active", "description" and groups (or) with 2 elements for key "deleted_at"', () => {
      const parser = new Parser();
      const result = parser.parse(
        "active eq 1,description li %casa,(deleted_at is null|deleted_at gt 2008-01-01)"
      );

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.li === "%casa");
      assert.ok(Array.isArray(result?.or));
      assert.ok(result?.or?.[0]?.deleted_at?.is === "null");
      assert.ok(result?.or?.[1]?.deleted_at?.gt === "2008-01-01");
    });

    it('should return object when option "separator" is modified to "&"', () => {
      const parser = new Parser({
        logicals: {
          ...Parser.defaults.logicals,
          and: "&"
        } as ParserLogicalsOptions
      });
      const result = parser.parse("active eq 1&description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.li === "%casa");
    });

    it('should return object when option "key" is modified', () => {
      const parser = new Parser({
        key: "[A-Za-z_]+"
      });
      const result = parser.parse("active eq 1,description_01 li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description_01 == null);
    });

    it('should return object when option "value" is modified', () => {
      const parser = new Parser({
        value: "\\\d+" // eslint-disable-line no-useless-escape
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description_01 == null);
    });

    it('should return object when option "operators" is modified', () => {
      const parser = new Parser({
        operators: Parser.defaults.operators!.concat(["my-operator"])
      });
      const result = parser.parse("active eq 1,description my-operator %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.["my-operator"] === "%casa");
    });

    it('should return object when option "operatorPrefix" is modified', () => {
      const parser = new Parser({
        operatorPrefix: "-"
      });
      const result = parser.parse("active-eq 1,description-li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.li === "%casa");
    });

    it('should return object when option "operatorSuffix" is modified', () => {
      const parser = new Parser({
        operatorSuffix: "-"
      });
      const result = parser.parse("active eq-1,description li-%casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1");
      assert.ok(result?.description?.li === "%casa");
    });

    it('should return object when option "mapKey" is modified', () => {
      const parser = new Parser({
        mapKey: (key) => `${key.toString()}_modified`
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active_modified?.eq === "1");
      assert.ok(result?.description_modified?.li === "%casa");
    });

    it('should return object when option "mapKeyParse" is modified', () => {
      const parser = new Parser({
        mapKeyParse: (key) => `${key.toString()}_modified`
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active_modified?.eq === "1");
      assert.ok(result?.description_modified?.li === "%casa");
    });

    it('should return object when option "mapValue" is modified', () => {
      const parser = new Parser({
        mapValue: (value) => `${value}_modified`
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1_modified");
      assert.ok(result?.description?.li === "%casa_modified");
    });

    it('should return object when option "mapValueParse" is modified', () => {
      const parser = new Parser({
        mapValueParse: (value) => `${value}_modified`
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.eq === "1_modified");
      assert.ok(result?.description?.li === "%casa_modified");
    });

    it('should return object when option "mapOperator" is modified', () => {
      const parser = new Parser({
        mapOperator: Mappers.SQL.operators
      });
      const result = parser.parse("active eq 1,description li %casa");

      assert.ok(isObject(result));
      assert.ok(result?.active?.["="] === "1");
      assert.ok(result?.description?.like === "%casa");
    });

    it("should return undefined when not has any filter", () => {
      const parser = new Parser();
      const result = parser.parse("active-not-working eq 1,description-not-working li %casa");

      assert.ok(result == null);
    });
  });
});
