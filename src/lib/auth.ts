"use server";

import fs from "fs/promises";
import path from "path";

const USERS_FILE = path.join(process.cwd(), "data", "users.json");

export async function getUsers() {
    try {
        const data = await fs.readFile(USERS_FILE, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist or is empty, return empty array
        return [];
    }
}

export async function loginUser(username: string, password: string) {
    const users = await getUsers();
    const user = users.find((u: any) => u.username === username);

    if (!user) {
        return { success: false, error: "User not found" };
    }

    if (user.password !== password) {
        return { success: false, error: "Wrong password" };
    }

    return { success: true, username: user.username };
}

export async function signupUser(payload: Record<string, string>) {
    const { username, password, ...rest } = payload;
    const users = await getUsers();
    const exists = users.find((u: any) => u.username === username);

    if (exists) {
        return { success: false, error: "User exists" };
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map((u: any) => u.id)) + 1 : 1,
        username,
        password,
        ...rest
    };

    users.push(newUser);

    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");

    return { success: true, username: newUser.username };
}
