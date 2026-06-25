import test from "node:test";
import assert from "node:assert/strict";
import { parseSensorMessage } from "../src/sensor.js";

test("gültige Sensordaten werden eingelesen", () => {
  const result = parseSensorMessage(
    JSON.stringify({
      machineId: "CNC-17",
      temperature: 68.4
    })
  );

  assert.deepEqual(result, {
    machineId: "CNC-17",
    temperature: 68.4
  });
});

test("ungültiges JSON wird abgelehnt", () => {
  assert.throws(
    () => parseSensorMessage("{kaputt"),
    /Ungültige JSON-Nachricht/
  );
});

test("eine Nachricht ohne machineId wird abgelehnt", () => {
  assert.throws(
    () =>
      parseSensorMessage(
        JSON.stringify({
          temperature: 68.4
        })
      ),
    /machineId fehlt/
  );
});

test("eine ungültige Temperatur wird abgelehnt", () => {
  assert.throws(
    () =>
      parseSensorMessage(
        JSON.stringify({
          machineId: "CNC-17",
          temperature: "heiß"
        })
      ),
    /Temperatur ist ungültig/
  );
});
