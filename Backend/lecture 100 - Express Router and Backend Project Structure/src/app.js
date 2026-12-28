import express from "express"; 
import router from "./routes/index.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("ok");
});

// route mounting
app.use("/api",router);

// 10 api users
// 10 api products 
// 10 api payment

app.listen(PORT, () => {
  console.log("Server is running on PORT :", PORT);
});

export default app;