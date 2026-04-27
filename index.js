const http = require("http");

const PORT = process.env.PORT;
const APP_NAME = process.env.APP_NAME;
const APP_ENV = process.env.APP_ENV;
const SECRET_MSG = process.env.SECRET_MSG;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      app: APP_NAME,
      env: APP_ENV,
      secret: SECRET_MSG,
      status: "running",
    })
  );
});

server.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT} [${APP_ENV}]`);
});
