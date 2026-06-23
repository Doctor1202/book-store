import Elysia from "elysia";
import { booksRoute } from "./booksAPI/books";
import { booksOrderRoute } from "./booksAPI/booksOrder";
import { env } from "./config/env";

const app = new Elysia();

app.use(booksRoute).use(booksOrderRoute).listen(env.PORT);
