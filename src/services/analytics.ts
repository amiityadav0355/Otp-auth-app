export const logEvent = (event: string, data?: any) => {
  const logs = JSON.parse(localStorage.getItem("logs") || "[]");

  logs.push({
    event,
    data,
    timestamp: new Date().toISOString(),
  });

  localStorage.setItem("logs", JSON.stringify(logs));
};
