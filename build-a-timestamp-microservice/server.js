import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

const dateHandler = (req, res) => {
  const dateString = req.params.date;

  let date;

  if (!dateString) {
    // No date provided: return current date
    date = new Date();
  } else if (/^-?\d+$/.test(dateString)) {
    // Numeric input: Unix timestamp in milliseconds
    date = new Date(Number(dateString));
  } else {
    // String input: parse date
    date = new Date(dateString);
  }

  // Validate date
  if (isNaN(date.getTime())) {
    return res.json({
      error: "Invalid Date"
    });
  }

  // Return Unix timestamp and UTC string
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
};

// Handle both /api and /api/:date
app.get(["/api", "/api/:date"], dateHandler);

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
