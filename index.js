// 1. Import the Express module
const express = require('express');

// 2. Create an instance of an Express application
const app = express();

// 3. Define the port you want the server to run on
const port = 3000;

// 4. Create a route for the root path ('/')
app.get('/', (req, res) => {
  res.send('Hello, your Express server is running!');
});

// 5. Start the server and listen on the defined port
app.listen(port, () => {
  console.log(`Server is up and listening at http://localhost:${port}`);
});