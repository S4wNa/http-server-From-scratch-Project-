import * as net from "net";

export function sendResponse(
  socket: net.Socket,
  body: any,
  statusCode: number
) {
  const statusText =
    {
      200: "OK",
      404: "Not Found",
      500: "Internal ServerError",
    }[statusCode] || "OK";
  const bodyRes = typeof body === "string" ? body : JSON.stringify(body);
  const response =
    `HTTP/1.1 ${statusCode} ${statusText}\r\n` +
    `Content-Type: application/json\r\n` +
    `Content-Length: ${Buffer.byteLength(bodyRes, "utf-8")}\r\n` +
    `\r\n` +
    bodyRes;
  socket.write(response);
  console.log(response);
  socket.end();
}
