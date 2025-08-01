const express = require("express");
const axios = require("axios");
const client = require("./client");
const app = express();
const PORT = 3000;

let isProfileHealthy = "true";

client.subscribe("serviceActive", (err, result) => {
  if (err) {
    // Just like other commands, subscribe() can fail for some reasons,
    // ex network issues.
    console.error("Failed to subscribe: %s", err.message);
  } else {
    // `count` represents the number of channels this client are currently subscribed to.
    console.log(
      `Subscribed successfully! This client is currently subscribed to ${result} channels.`
    );
  }
});

client.on("message", (channel, msg) => {
  if (channel === "serviceActive") {
    isProfileHealthy = msg;
  }
});

app.get("/post/:postId", async (req, res) => {
  // Mock post data
  const posts = {
    101: { id: 101, content: "Hello world", userId: "1" },
    102: { id: 102, content: "Express is great", userId: "2" },
  };
  const post = posts[req.params.postId];
  if (!post) return res.status(404).send({ error: "Post not found" });

  console.log({ isProfileHealthy });
  if (isProfileHealthy === "false") {
    res.json({ post });
  }

  try {
    // Call profile service for user info
    const profileResponse = await axios.get(
      `http://localhost:3001/profile/${post.userId}`
    );
    const profile = profileResponse.data;

    res.json({ post, profile });
  } catch (error) {
    res.status(500).send({ error: "Error fetching profile info" });
  }
});

app.listen(PORT, () => {
  console.log(`Post service running on port ${PORT}`);
});
