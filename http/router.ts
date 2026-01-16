import * as net from "net";
import { sendResponse } from "./response";
export class Router {
  private routes: { [key: string]: any };

  constructor() {
    this.routes = {};
    // {
    //
    // "GET /users":()=>{} fucntion...
    //"POST /users":()=>{} fucntion...
    //}
  }

  get(path: string, handler: any) {
    this.routes["GET" + " " + path] = handler;
  }
  post(path: string, handler: any) {
    this.routes["POST" + " " + path] = handler;
  }
  match(method: string, path: string) {
    return this.routes[method + " " + path] || null;
  }
}

export const router = new Router();

const users: string[] = ["Arc", "Alice"];

function listUser(socket: net.Socket, req: any) {
  sendResponse(socket, { users }, 200);
}
function createUser(socket: net.Socket, req: any) {
  if (!req.body?.name) {
    sendResponse(socket, { message: "Missing name" }, 400);
    return;
  }
  users.push(req.body.name);
  sendResponse(socket, { message: "user created", user: req.body.name }, 200);
  console.log(users);
}
router.get("/users", listUser);
router.post("/users", createUser);
