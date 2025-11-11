// Helvetia / DAPI / H.TAG – Backend mínimo (ejemplo)
// Servidor HTTP simple que simula la recepción de eventos SOS.

const http = require("http");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/event") {
    let body = "";
    req.on("data", chunk => (body += chunk.toString()));
    req.on("end", () => {
      console.log("📡 Evento recibido desde dispositivo:", body);
      // TODO:
      // - Parsear JSON
      // - Guardar en base de datos
      // - Actualizar mini-map Helvetia
      // - Notificar a app / contactos
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok" }));
    });
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Helvetia / DAPI backend up\n");
  }
});

server.listen(PORT, () => {
  console.log("🚀 Backend Helvetia DAPI escuchando en puerto", PORT);
});
