import type { Task } from "../taskTypes"
import { formatDate } from "../formatDate"

type Props = {
    task: Task;
}

export default function TaskDetail({ task }: Props) {
    return (
        <div>
            <h2>{task.title}</h2>

            <dl>
                <dt>状態</dt>
                <dd>{task.done ? "完了" : "未完了"}</dd>

                <dt>詳細</dt>
                <dd style={{ whiteSpace: "pre-wrap" }}>{task.detail || "－"}</dd>

                <dt>期限</dt>
                <dd>{formatDate(task.dueDate)}</dd>
            </dl>
        </div>
    )
}