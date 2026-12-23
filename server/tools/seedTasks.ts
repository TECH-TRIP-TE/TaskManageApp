import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const USER_ID = 4;
const COUNT = 40;

const now = Date.now();

const tasks = Array.from({ length: COUNT }, (_, index) => {
    const no = index + 1;
    return {
        title: `テストタスク${String(no).padStart(2, "0")}`,
        detail: no % 2 === 0 ? `テスト用の詳細${no}` : null, // 半分は詳細なし
        dueDate:
            no % 5 === 0 ? null : new Date(Date.UTC(2026, 11, 20 + no)), // 5件に1件は期限なし
        done: no % 3 === 0, // 3件に1件は完了
        userId: USER_ID,
        createdAt: new Date(now - no * 60 * 1000), // 1分ずつずらす
    };
});

try {
    const result = await prisma.task.createMany({ data: tasks });
    console.log(`${result.count}件登録しました`);
} finally {
    await prisma.$disconnect();
}