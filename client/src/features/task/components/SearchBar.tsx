import { useState } from "react";

type Props = {
    onSearch: (keyword: string, done: string) => void;
};

export default function SearchBar({ onSearch }: Props) {
    const [keyword, setKeyword] = useState("");
    const [done, setDone] = useState("");

    function handleClick() {
        onSearch(keyword, done);
    }

    return (
        <div>
            <h2>タスク検索</h2>
            <input
                type="text"
                placeholder="キーワード"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
            />
            <select
                value={done}
                onChange={(event) => setDone(event.target.value)}
            >
                <option value="">すべて</option>
                <option value="false">未完了</option>
                <option value="true">完了</option>
            </select>
            <button onClick={handleClick}>検索</button>
        </div>
    )
}