const express = require('express');
const mysql = require('mysql2');

const app = express();

const config = {
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'nodedb',
};

function handleConnection() {
  const connection = mysql.createConnection(config);

  connection.connect((err) => {
    if (err) {
      console.log('Error connecting to MySQL, trying again...');
      setTimeout(handleConnection, 2000);
      return;
    }

    console.log('Connected to MySQL!');

    app.get('/', (req, res) => {
      connection.query(`
        CREATE TABLE IF NOT EXISTS people (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255)
        )
      `);

      const name = `User-${Math.floor(Math.random() * 1000)}`;

      connection.query(`INSERT INTO people(name) VALUES(?)`, [name]);

      connection.query(`SELECT * FROM people`, (err, results) => {
        if (err) {
          return res.status(500).send(err);
        }

        let html = `
          <h1>Full Cycle Rocks!</h1>
          <ul>
        `;

        results.forEach((person) => {
          html += `<li>${person.name}</li>`;
        });

        html += '</ul>';

        res.send(html);
      });
    });

    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  });
}

handleConnection();
