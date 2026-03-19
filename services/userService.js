const db = require("../config/db");

exports.createUser = (username, password) => {
  return new Promise((resolve, reject) => {
    const query = `INSERT INTO users (username, password) VALUES (?, ?)`;

    db.run(query, [username, password], function (err) {
      if (err) return reject(err);

      resolve({ id: this.lastID, username });
    });
  });
};

exports.findUserByUsername = (username) => {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT * FROM users WHERE username = ?`,
      [username],
      (err, row) => {
        if (err) return reject(err);
        resolve(row);
      }
    );
  });
};

exports.getAllUsers = () => {
  return new Promise((resolve, reject) => {
    db.all(`SELECT id, username FROM users`, [], (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
};
