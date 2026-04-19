import e from "express";
import express from "express";

const app = express();

app.use(express.json());

app.get("/user", (req, res, next) => {
  try {
    throw new Error("Something went wrong");
  } catch (err) {
    next(err);
  }
});
app.use((err, req, res, next) => {
  console.log(err.message);
  res.json({
    message: err.message,
  });
});

// app.get("/test", (req, res, next) => {
//   next({ message: "something went wrong!" });
// });

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
