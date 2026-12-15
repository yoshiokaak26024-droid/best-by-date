CREATE TABLE users(
    user_id BIGINT NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    PRIMARY KEY (user_id),
    UNIQUE (email)
);

CREATE TABLE items(
    item_id BIGINT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    expiration_date DATE,
    user_id INT,
    PRIMARY KEY (item_id),
    FOREIGN KEY (user_id) REFERENCES USERS(user_id)
);