import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";
import cors from "cors";

const app = express();
const prisma = new PrismaClient();

app.use(cors({ origin: "http://localhost:5173" }));

app.use(express.json());

app.get("/api/health", (req, res) => {
    return res.json({ ok: true });
});

app.post("/api/echo", (req, res) => {
    return res.status(201).json({ received: req.body });
});

// タスク一覧
app.get("/api/tasks", async (req, res) => {

    const keyword = req.query.keyword ? String(req.query.keyword || "").trim() : undefined;

    const done =
        req.query.done === "true" ? true :
            req.query.done === "false" ? false :
                undefined;

    const tasks = await prisma.task.findMany({
        where: {
            done: done,
            ...(keyword && {
                OR: [
                    { title: { contains: keyword, mode: "insensitive" } },
                    { detail: { contains: keyword, mode: "insensitive" } },
                ],
            }),
        },
        orderBy: [{ done: "asc" }, { createdAt: "desc" }],
    });

    if (tasks.length === 0) {
        return res.json({ error: "条件に一致するタスクはありません。" });
    }

    return res.json({ tasks: tasks });
});

// タスク登録
app.post("/api/tasks", async (req, res) => {
    // タイトル
    const title = String(req.body.title || "").trim();

    if (title === "") {
        return res.status(400).json({ error: "タイトルを入力してください" });
    }

    if (title.length > 100) {
        return res.status(400).json({ error: "タイトルは100文字以内で入力してください" });
    }

    // 完了期限
    const str_due_date = String(req.body.str_due_date || "").trim();

    const dueDate = str_due_date ? new Date(str_due_date) : null;

    if (dueDate !== null && isNaN(dueDate.getTime())) {
        return res.status(400).json({ error: "日付を正しく入力してください。" });
    }

    // 詳細
    const detail = req.body.detail ? String(req.body.detail) : null;

    if (detail !== null && detail.length > 1000) {
        return res.status(400).json({ error: "詳細は1000文字以内にしてください" });
    }

    const task = await prisma.task.create({
        data: {
            title: title,
            detail: detail,
            dueDate: dueDate,
            // userId: Number(req.userId),
            userId: 2, // テスト用
        },
    });

    return res.status(201).json({ task: task });
});

// 1件取得
app.get("/api/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "IDは数字で指定してください" })
    }

    const task = await prisma.task.findFirst({
        // where: { id: id, userId: req.userId },
        where: { id: id, userId: 2 }, // テスト用
    });

    if (!task) {
        return res.status(404).json({ error: "タスクが見つかりません。削除されたか、閲覧する権限がありません。" });
    }

    return res.json({ task: task });
});

// 編集
app.put("/api/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "IDは数字で指定してください" });
    }

    const found = await prisma.task.findFirst({
        // where: { id: id, userId: req.userId },
        where: { id: id, userId: 2 }, // テスト用
    });

    if (!found) {
        return res.status(404).json({ error: "タスクが見つかりません。削除されたか、閲覧する権限がありません。" })
    }

    // タイトル
    const title = String(req.body.title || "").trim();

    if (title === "") {
        return res.status(400).json({ error: "タイトルを入力してください" });
    }

    if (title.length > 100) {
        return res.status(400).json({ error: "タイトルは100文字以内で入力してください" });
    }

    // 完了期限
    const str_due_date = String(req.body.str_due_date || "").trim();

    const dueDate = str_due_date ? new Date(str_due_date) : null;

    if (dueDate !== null && isNaN(dueDate.getTime())) {
        return res.status(400).json({ error: "日付を正しく入力してください。" });
    }

    // 詳細
    const detail = req.body.detail ? String(req.body.detail) : null;

    if (detail !== null && detail.length > 1000) {
        return res.status(400).json({ error: "詳細は1000文字以内にしてください" });
    }

    const task = await prisma.task.update({
        where: { id: id },
        data: {
            title: title,
            dueDate: dueDate,
            detail: detail,
        },
    });

    return res.json({ task: task });
});

// 完了フラグ切り替え
app.patch("/api/tasks/:id/done", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "IDは数字で指定してください" });
    }

    const found = await prisma.task.findFirst({
        // where: { id: id, userId: req.userId },
        where: { id: id, userId: 2 }, // テスト用
    });

    if (!found) {
        return res.status(404).json({ error: "タスクが見つかりません。削除されたか、閲覧する権限がありません。" });
    }

    const task = await prisma.task.update({
        where: { id: id },
        data: { done: !found.done },
    });

    return res.json({ task: task });
});

// 削除
app.delete("/api/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
        return res.status(400).json({ error: "IDは数字で指定してください" });
    }

    const found = await prisma.task.findFirst({
        // where: { id: id, userId: req.userId},
        where: { id: id, userId: 2 }, // テスト用
    });

    if (!found) {
        return res.status(404).json({ error: "タスクが見つかりません。削除されたか、閲覧する権限がありません。" });
    }

    await prisma.task.delete({ where: { id: id } });

    return res.status(204).end();
});

app.use((req, res) => {
    return res.status(404).json({ error: "APIが見つかりません" });
});

app.listen(3000, () => {
    console.log("APIサーバー起動: http://localhost:3000");
});