CREATE TABLE IF NOT EXISTS users(
    user_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    user_name VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    PRIMARY KEY (user_id),
    UNIQUE (email)
);

CREATE TABLE IF NOT EXISTS items(
    item_id INTEGER NOT NULL GENERATED ALWAYS AS IDENTITY,
    item_name VARCHAR(255) NOT NULL,
    expiration_date DATE NOT NULL,
    user_id INTEGER NOT NULL,
    PRIMARY KEY (item_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);