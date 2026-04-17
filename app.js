import express from "express";

const app = express();

app.use(express.json());

// app.get("/", (req, res, next) => {
//   res.send("error handlin");
//     next();
// });
// app.use((req, res) => {
//   console.log("next");
//   //   res.send("next");
// });

app.get("/test", (req, res, next) => {
  next({ message: "something went wrong!" });
});

app.use((error, req, res, nex) => {
  console.log("http://localhost:3000");
});
