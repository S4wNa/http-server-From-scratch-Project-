import * as net from "net";
import { sendResponse } from "./response.ts";
import { router } from "./router.ts";
export class Server {
  private port: number;
  constructor(port: number) {
    this.port = port;
  }

  public start() {
    //create tcp server
    net
      .createServer((socket) => {
        socket.on("close", () => {
          socket.end();
        });

        socket.on("data", (data) => {
          // console.log(` Data receive by Client side : ${data}`);

          // // GET / HTTP/1.1\r\nHost: localhost:4221\r\n\r\n <-- example

          // //Convert byte into string
          let request: string = data.toString();

          const [headerPart, bodyPart = ""] = request.split("\r\n\r\n");
          // GET / HTTP/1.1\r\nHost: localhost:4221\r\n\r\n body... <-- example
          // ["GET / HTTP/1.1\r\nHost: localhost:4221","body..." ]
          let lines = headerPart.split("\r\n");
          // ["GET / HTTP/1.1", "Host: localhost:4221", ... ]

          let requestLine = lines.shift();
          const [method, path, _] = requestLine?.split(" ") ?? ["", "", ""];
          //["GET', '/' ,'HTTP/1.1"]

          let body: any = null;
          //
          // --> {  name : "Alice" }
          //

          const header: { [key: string]: string } = {};
          lines.forEach((line) => {
            const [key, value] = line.split(": ");
            if (key && value) header[key.toLowerCase()] = value;
          });
          // --> this line gives =>
          // "host": "localhost:4221",
          // "content-type" = "application/json"...
          // const header: { [key: string]: string } = {};
          // will look like -> "Content-Type"="application/json"
          if (header["content-type"] === "application/json" && bodyPart) {
            try {
              body = JSON.parse(bodyPart);
              // {
              // name:"Alice"
              //  }
            } catch (error) {
              console.error("Invalid Json Body", error);
            }
          }
          const req = { method, path, headers: header, body };

          //Routes
          const handler = router.match(method, path);
          if (handler) {
            handler(socket, req);
          } else {
            sendResponse(socket, { error: "Not Found" }, 404);
          }
        });

        socket.on("error", (err) => {
          console.error("Socket error: ", err);
          socket.end();
        });
      })
      .listen(this.port);
  }
}

const server = new Server(4221);
server.start();
console.log(`Server listening on port 4221`);
