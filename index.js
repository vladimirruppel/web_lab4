const express = require("express");
const db = require("./db");
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Инициализируем БД при запуске
db.init().catch(error => {
    console.error("Критическая ошибка при инициализации БД:", error);
    process.exit(1);
});

// GET /notes - Получить все заметки
app.get("/notes", async (req, res) => {
    try {
        const notes = await db.getAllNotes();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера", error });
    }
});

// GET /notes/:id - Получить одну заметку
app.get("/notes/:id", async (req, res) => {
    try {
        const note = await db.getNoteById(req.params.id);
        if (note) {
            res.status(200).json(note);
        } else {
            res.status(404).json({ message: "Заметка не найдена" });
        }
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера", error });
    }
});

// POST /notes - Создать новую заметку
app.post("/notes", async (req, res) => {
    try {
        const newNote = await db.createNote(req.body);
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера", error });
    }
});

// PUT /notes/:id - Обновить заметку
app.put("/notes/:id", async (req, res) => {
    try {
        const updatedNote = await db.updateNote(req.params.id, req.body);
        if (updatedNote) {
            res.status(200).json(updatedNote);
        } else {
            res.status(404).json({ message: "Заметка не найдена" });
        }
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера", error });
    }
});

// DELETE /notes/:id - Удалить заметку
app.delete("/notes/:id", async (req, res) => {
    try {
        const deletedNote = await db.deleteNote(req.params.id);
        if (deletedNote) {
            res.status(204).send(); // 204 No Content
        } else {
            res.status(404).json({ message: "Заметка не найдена" });
        }
    } catch (error) {
        res.status(500).json({ message: "Ошибка сервера", error });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
