require('dotenv').config()
const express = require("express");
const app = express();
const multer = require("multer");
const uploadImage = require("./services/Post.services");
const postModel = require('./models/post.models')
const cors = require('cors')

app.use(express.json());
app.use(cors())
const upload = multer({ storage: multer.memoryStorage() });

app.post("/post", upload.single("image"), async (req, res) => {
  const response = await uploadImage(req.file.buffer);
  const post  =  await postModel.create({
    image: response.url,
    caption: req.body.caption
  })


  return res.status(201).json({
    message: "Post created successuflly",
    post
  })
});
app.get("/feed", async (req, res) => {
    const posts = await postModel.find()

    return res.status(200).json({
        message: "Post Featch successfully",
        posts
    })
});

module.exports = app;
