import TaskListPage from "./pages/TaskListPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/tasks" replace />} />
                <Route path="/tasks" element={<TaskListPage />} />
                <Route path="/tasks/:taskId" element={<TaskDetailPage />} />
            </Routes>
        </BrowserRouter>
    );

}