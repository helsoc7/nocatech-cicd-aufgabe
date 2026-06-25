import { loadConfig } from "./config.js";
import { parseSensorMessage } from "./sensor.js";

function main() {
  const config = loadConfig();
  const exampleMessage = JSON.stringify({
    machineId: "CNC-17",
    temperature: 68.4
  });

  const sensorData = parseSensorMessage(exampleMessage);

  console.log(
    `${config.serviceName} verbindet sich mit ${config.mqttBrokerUrl}`
  );
  console.log("Beispieldaten:", sensorData);
}

main();
