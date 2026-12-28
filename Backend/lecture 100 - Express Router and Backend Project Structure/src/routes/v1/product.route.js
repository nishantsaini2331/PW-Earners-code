import express from "express";
const productRoute = express.Router();

productRoute.get("/:id", (req, res) => {
  res.json({
    data: {
      name: "Iphone 500 pro max",
      price: 325353,
    },
  });
});

export default productRoute;