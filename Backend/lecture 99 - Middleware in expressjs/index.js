import express from "express";
import path from "path"

const app = express();
const PORT = 5007;
app.use(express.json());

function globalMiddleware(req,res,next){ 
    res.setHeader("pw" , "earners")
    next();
}

app.use(globalMiddleware);
app.use("/nishant" ,express.static(path.join(import.meta.dirname , "public")))

app.get("/", (req, res) => {
  res.send("ok");
});


function isAuthorized(req, res, next) {
  console.log("middleware executing");
  const id = Number(req.params.id)
  const isOwner = id === 5;

  if (isOwner) {
    return next();
  }

  res.status(403).json({
    succes: false,
    message: "Unauthorized",
  });
}

function updateProfile(req, res) {
  res.json({
    success: true,
    message: "Profile updated",
  });
}

app.patch("/profile/:id", isAuthorized, updateProfile);

app.listen(PORT, () => {
  console.log(`Server is running : http://localhost:${PORT}`);
});
