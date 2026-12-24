import { formatDate } from "../formatDate";
import type { Task } from "../taskTypes";
import { Link } from "react-router-dom";

type Props = {
    tasks: Task[];
    onToggle: (id: number) => void;
};

export default function TaskList({ tasks, onToggle }: Props) {
    return (
        <table className="task-table">
            <thead>
                <tr>
                    <th>完了</th>
                    <th>タイトル</th>
                    <th>期限</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map((task) => (
                    <tr key={task.id}>
                        <td>
                            <input type="checkbox"
                                checked={task.done}
                                onChange={() => onToggle(task.id)}
                            />
                        </td>
                        <td><Link to={`/tasks/${task.id}`}>{task.title}</Link></td>
                        <td>{formatDate(task.dueDate)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
};