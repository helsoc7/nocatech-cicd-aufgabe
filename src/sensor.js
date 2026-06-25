export function parseSensorMessage(rawMessage) {
  let message;

  try {
    message = JSON.parse(rawMessage);
  } catch {
    throw new Error("Ungültige JSON-Nachricht");
  }

  if (!Number.isFinite(message.temperature)) {
    throw new Error("Temperatur ist ungültig");
  }

  // Absichtlicher Fehler:
  // Eine fehlende machineId wird unbemerkt durch "unknown" ersetzt.
  return {
    machineId: message.machineId ?? "unknown",
    temperature: message.temperature
  };
}
