import http from "node:http";

const shoes = [
  { title: "bata", price: 342 },
  { title: "rupani", price: 4534 },
  { title: "flite", price: 345 },
  { title: "relaxo", price: 5445 },
];

const phones = [
  { title: "iphone 500 pro max", price: 73649 },
  { title: "samsung 64 ulta galaxy black hole", price: 23535 },
  { title: "Iqoo 7000", price: 54523 },
  { title: "Poco 100x infinity", price: 52532 },
];

// Returns a new instance of Server.
const server = http.createServer((req, res) => {
//   console.log("HTTP Method", req.method);
//   console.log("HEADERS",req.headers);
  // console.log("url", req.url);
  // console.log(res);

  let { url, method } = req;

  if (url === "/") {
    res.end("<h1>Welcome to ecommerce website</h1>");
  } else if (url === "/shoes" && method === "GET") {
    res.setHeader("Content-type", "application/json");
    res.end(JSON.stringify(shoes));
  } else if (url === "/shoes" && method === "POST") { 
    req.on("data" , (chunks) => {
     shoes.push(JSON.parse(chunks.toString()))
    })
    res.end("shoes added");
  } else if (url === "/phones") {
    res.setHeader("Content-type", "application/json");
    res.end(JSON.stringify(phones));
  } else {
    res.end("not found");
  }

  //   res.statusCode = "201";
  // res.end("Hello, this is response");
  // res.end("<h1>This html</h1> <mark>this is mark tag</mark>")
  //   res.setHeader("Content-type" , "text/plain")
  //   res.setHeader("Content-type", "application/json");

  //   res.end(JSON.stringify({ name: "nishant", age: 24 }));
  console.log("request has arrived");
});

server.listen(3000, () => {
  console.log("Server started on port", 3000);
});
