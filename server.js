// Wisp relay for the CBM proxy page (cbmarket.ca/proxy/).
// Any host that runs Node and allows WebSockets can run this: `npm install` then `npm start`.
import http from "node:http";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";

logging.set_level(logging.WARN);

// Web traffic only. This stops strangers from using the relay for email spam etc.
wisp.options.port_whitelist = [80, 443];
wisp.options.allow_udp_streams = false;
wisp.options.allow_private_ips = false;
wisp.options.allow_loopback_ips = false;

const port = Number(process.env.PORT) || 8080;

const server = http.createServer((req, res) => {
  // Plain page so the host's health check (and you) can see it's running.
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("CBM Wisp relay is running. Use wss://<this address>/ in the proxy settings.\n");
});

server.on("upgrade", (req, socket, head) => {
  wisp.routeRequest(req, socket, head);
});

server.listen(port, "0.0.0.0", () => {
  console.log("Wisp relay listening on port " + port);
});
