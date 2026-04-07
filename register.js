function captureFace() {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0);

  const image = canvas.toDataURL("image/png");

  // SEND TO BACKEND
  fetch("http://localhost:5000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ image })
  })
  .then(res => res.json())
  .then(data => {
    alert("Face Registered Successfully!");
  })
  .catch(err => {
    console.error(err);
    alert("Error saving face");
  });
}
