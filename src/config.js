export function loadConfig(env = process.env) {
  const brokerUrl = env.MQTT_BROKER_URL;

  if (!brokerUrl || brokerUrl.trim() === "") {
    throw new Error("MQTT_BROKER_URL fehlt");
  }

  return {
    mqttBrokerUrl: brokerUrl,
    serviceName: env.SERVICE_NAME || "sensor-ingestion-service"
  };
}
