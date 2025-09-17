import mysql from "mysql2/promise";

// create connection pool (better than single connection)
const pool = mysql.createPool({
  host: "localhost",
  user: "root",          // your MySQL username
  password: "12345",  // your MySQL password
  database: "meeting_scheduler", // your DB name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;
