const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  const url = req.url;
  const methode = req.method
  if (url === "/") {
    res.statusCode = 200;
    res.end(JSON.stringify({ name: "Issa", lastName: "Niang" }));
  } else if (url === "/users" && methode ==='GET') {
    res.statusCode = 200;
    res.end(
      JSON.stringify([
        { name: "Issa", lastName: "Niang" },
        { name: "Issa", lastName: "Niang" },
        { name: "Issa", lastName: "Niang" },
      ]),
    );
  }else if (url === "/users" && methode ==='POST') {
    res.statusCode = 201;
    res.end(
      JSON.stringify([
        { message: "User creer" },
        
      ]),
    );
  }else if (url === "/users" && methode ==='PUT') {
    res.statusCode = 200;
    res.end(
      JSON.stringify([
        { message: "User modifier" },
      ]),
    );
  }else{
    res.statusCode = 404;
    res.end(JSON.stringify({message:'Route not found'}))
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/\n");
});
