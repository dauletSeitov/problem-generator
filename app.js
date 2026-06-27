// app.js
const http = require('http');

let users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  const { method, url } = req;

  // 🟢 GET /users — list all users
  if (url === '/users' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(users));
  }

  // 🟢 GET /users/:id — get one user
  else if (url.startsWith('/users/') && method === 'GET') {
    const id = parseInt(url.split('/')[2]);
    const user = users.find(u => u.id === id);
    if (user) {
      res.writeHead(200);
      res.end(JSON.stringify(user));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: 'User not found' }));
    }
  }

  // 🟢 POST /users — create new user
  else if (url === '/users' && method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const newUser = JSON.parse(body);
      newUser.id = users.length ? users[users.length - 1].id + 1 : 1;
      users.push(newUser);
      res.writeHead(201);
      res.end(JSON.stringify(newUser));
    });
  }

  // 🟢 PUT /users/:id — update user
  else if (url.startsWith('/users/') && method === 'PUT') {
    const id = parseInt(url.split('/')[2]);
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const updatedData = JSON.parse(body);
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) {
        users[index] = { ...users[index], ...updatedData };
        res.writeHead(200);
        res.end(JSON.stringify(users[index]));
      } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'User not found' }));
      }
    });
  }

  // 🟢 DELETE /users/:id — delete user
  else if (url.startsWith('/users/') && method === 'DELETE') {
    const id = parseInt(url.split('/')[2]);
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
      const deletedUser = users.splice(index, 1);
      res.writeHead(200);
      res.end(JSON.stringify(deletedUser[0]));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: 'User not found' }));
    }
  }

  // 🔴 404 Not Found
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}/`);
});
