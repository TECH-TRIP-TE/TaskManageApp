import { useEffect, useState } from "react";
import LoginForm from "../features/auth/components/LoginForm";

type User = {
    id: number;
    name: string;
    email: string;
};

export default function LoginPage() {
    const [user, setUser] = useState<User | null>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");   
    const [error, setError] = useState("");
    const [mode, setMode] = useState("");
    
    const handleLogin = async () => {
        
    }

    if (user === null) {
        return (
            <div>
                { mode === "login" && (
                    <div>
                        <LoginForm onLogin={}>
                        {/* <h1>ログイン</h1>
                        { error !== "" && <p>{error}</p> }

                        <p>
                            メールアドレス：
                            <input value={email} onChange={(event) => setEmail(event.target.value)} />
                        </p>
                        <p>
                            パスワード（8文字以上・半角72文字以内）：
                            <input
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                            />
                        </p>

                        <button onClick={handleLogin}>ログイン</button> */}
                    </div>
                )}
                { mode === "register" && (
                    <div>
                        <RegisterForm />
                        {/* <h1>新規登録</h1>
                        { error !== "" && <p>{error}</p> }

                        <button onClick={handleRegister}>新規登録</button> */}
                    </div>
                )}
            </div>
        )
    }
}