const { Pool } = require("pg");

const pool = new Pool({
    user: "myuser",
    host: "localhost",
    database: "mydatabase",
    password: "mypassword",
    port: 5432,
});

// Функция для инициализации таблицы
const initializeDatabase = async () => {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS notes (
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                content TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;
        await pool.query(createTableQuery);
        console.log("✓ Таблица notes инициализирована");
    } catch (error) {
        console.error("✗ Ошибка при инициализации таблицы:", error.message);
        throw error;
    }
};

// Обернем наши функции в один объект для экспорта
const db = {
    // Инициализация БД
    init: initializeDatabase,

    // Получение всех заметок
    getAllNotes: async () => {
        const result = await pool.query("SELECT id, title, content, created_at FROM notes ORDER BY id ASC");
        return result.rows;
    },

    // Получение одной заметки
    getNoteById: async (id) => {
        const result = await pool.query("SELECT id, title, content, created_at FROM notes WHERE id = $1", [
            id,
        ]);
        return result.rows[0];
    },

    // Создание новой заметки
    createNote: async ({ title, content }) => {
        const result = await pool.query(
            "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING id, title, content, created_at",
            [title, content]
        );
        return result.rows[0];
    },

    // Обновление заметки
    updateNote: async (id, { title, content }) => {
        const result = await pool.query(
            "UPDATE notes SET title = $1, content = $2 WHERE id = $3 RETURNING id, title, content, created_at",
            [title, content, id]
        );
        return result.rows[0];
    },

    // Удаление заметки
    deleteNote: async (id) => {
        const result = await pool.query(
            "DELETE FROM notes WHERE id = $1 RETURNING id, title, content, created_at",
            [id]
        );
        return result.rows[0];
    },
};

module.exports = db;
