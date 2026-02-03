import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";

connectDB()

app.listen(Number(env.PORT), () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});
