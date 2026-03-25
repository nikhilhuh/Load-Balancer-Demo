// loadBalancer.js
const http = require("http");
const httpProxy = require("http-proxy");

const proxy = httpProxy.createProxyServer();

const servers = [
  "http://localhost:3001",
  "http://localhost:3002",
];

let current = 0;

const server = http.createServer((req, res) => {
  const target = servers[current];

  console.log(`Forwarding request to: ${target}`);

  proxy.web(req, res, { target });

  // Round Robin logic
  current = (current + 1) % servers.length;
});

server.listen(3000, () => {
  console.log("Load balancer running on port 3000");
});