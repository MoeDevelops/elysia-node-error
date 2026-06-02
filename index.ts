import node from "@elysia/node";
import Elysia from "elysia";

const PORT = 3000

const app = new Elysia({ adapter: node() }).get("/", () => "Hello, World!")
app.listen(PORT)

console.log(`Listening on http://localhost:${PORT}`)