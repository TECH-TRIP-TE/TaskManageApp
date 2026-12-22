import { useState } from "react"

type Props = {
    onAdd: (title: string, detail: string, dueDate: string) => void;
};

export default function AddTaskBar({ onAdd }: Props) {
    const [title, setTitle] = useState("");
    const [detail, setDetail] = useState("");
    const [dueDate, setDueDate] = useState("");

    function handleClick() {
        if (title.trim() === "") return;
        onAdd(title, detail, dueDate);
        setTitle("");
        setDetail("");
        setDueDate("");
    }

    return (
        <div>
            <h2>タスク登録</h2>
            <input
                value={title}
                placeholder="タスク名を入力…"
                onChange={(event) => setTitle(event.target.value)}
            />
            <input
                value={detail}
                placeholder="詳細を入力…"
                onChange={(event) => setDetail(event.target.value)}
            />
            <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
            />
            <button onClick={handleClick}>追加</button>
        </div>
    );
}

