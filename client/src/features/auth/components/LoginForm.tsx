import { useEffect, useState } from "react"
import type { User } from "../userTypes"

type Props = {
    user: User;
    onLogin: (email: string, password: string) => void;
};

export default function LoginForm({ onLogin }: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleClick() {
        onLogin(email, password);
        setEmail("");
        setPassword("");
    }


    return (
        <div>
            <h1>ログイン</h1>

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

            <button onClick={handleClick}>ログイン</button>
        </div>
    )
}
