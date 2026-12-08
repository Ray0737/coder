---
title: Databases
summary: Tables and documents, a few lines of SQL, and how to choose where data lives.
---

> [!aha] A database keeps data after the program stops, and lets many people use it at once.

## Two main families

| | SQL (relational) | NoSQL (often documents) |
|---|---|---|
| Shape | Tables with rows and columns | JSON-like records |
| Rules | Fixed structure, links between tables | Flexible structure |
| Examples | PostgreSQL, MySQL, SQLite | MongoDB, Firestore |

If you are unsure, start with SQL. Most app data has links: users, orders, scores.

## A little SQL

```
CREATE TABLE students (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 0 AND 100)
);

INSERT INTO students (name, score) VALUES ('Ann', 82);
SELECT name, score FROM students WHERE score >= 50 ORDER BY score DESC;
UPDATE students SET score = 90 WHERE id = 1;
DELETE FROM students WHERE id = 1;
```

> [!warn] `UPDATE` or `DELETE` without `WHERE` changes **every row**. Run a `SELECT` with the same `WHERE` first.

## Linking tables

```
students                 clubs
id  name  club_id        id  title
1   Ann   2              1   Music
2   Boss  1              2   Robot
```

`club_id` points to a row in `clubs`, so each club name is stored once.

## Never build queries by gluing text

```
# unsafe: the user's text becomes part of the command
db.execute("SELECT * FROM students WHERE name = '" + name + "'")

# safe: the value is sent separately
db.execute("SELECT * FROM students WHERE name = ?", (name,))
```

The unsafe line allows **SQL injection**. The placeholder sign can differ between libraries.

## Where to keep data

| Place | Good for |
|---|---|
| `localStorage` in the browser | One person's settings or notes, nothing secret |
| SQLite, one file | Learning, small apps on one machine |
| Hosted database (Supabase, Neon, Firebase, MongoDB Atlas) | Shared data online without running a server |
| Your own database server | When you need control and can look after it |

With Supabase or Firebase, the browser may talk to the database directly, so you **must** set the access rules.

Back up data you care about, and try restoring it once.

## Try it

1. Use Python's built-in `sqlite3` to create the table above.
2. Add three students and select those with a score of 50 or more.
