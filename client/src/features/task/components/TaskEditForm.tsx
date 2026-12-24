import { useEffect, useState } from "react";
import type { Task } from "../taskTypes";
import { formatDate } from "../formatDate";

type Props = {
    task: Task;
    onSave: (title: string, detail: string, dueDate: string) => void;
    onCancel: () => void;
}

export default function TaskEditForm({ task, onSave, onCancel }: Props) {
    const [title, setTitle] = useState(task.title);
    const [detail, setDetail] = useState(task.detail ?? "");
    const [dueDate, setDueDate] = useState(
        task.dueDate ? formatDate(task.dueDate) : ""
    );

    // 保存ボタン押下時処理
    function handleSubmit() {
        onSave(title.trim(), detail.trim(), dueDate);
    }

    return (
        <div>

            <div>
                <label htmlFor="edit-title">タイトル</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="edit-detail">詳細</label>
                <textarea
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="edit-due-date">期限</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />
            </div>

            <button type="button" onClick={handleSubmit}>保存</button>
            <button type="button" onClick={onCancel}>キャンセル</button>
        </div>
    )
}