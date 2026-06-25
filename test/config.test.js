import test from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.js";

test("loadConfig übernimmt die MQTT-Broker-URL", () => {
  const config = loadConfig({
    MQTT_BROKER_URL: "mqtts://broker.novatech.local:8883",
    SERVICE_NAME: "sensor-test"
  });

  assert.equal(
    config.mqttBrokerUrl,
    "mqtts://broker.novatech.local:8883"
  );
  assert.equal(config.serviceName, "sensor-test");
});

test("loadConfig bricht bei fehlender MQTT_BROKER_URL ab", () => {
  assert.throws(() => loadConfig({}), /MQTT_BROKER_URL fehlt/);
});
