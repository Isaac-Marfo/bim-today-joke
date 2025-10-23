import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const result = await axios.get(
      //   "https://official-joke-api.appspot.com/random_joke"
      "https://v2.jokeapi.dev/joke/Any?type=single"
    );
    console.log(result.data);
    res.render("index.ejs", {
      joke: result.data.joke,
    });
  } catch (error) {
    console.log(error.response.data);
    res.status(500);
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
