interface UserInfo {
    name: string;
    age: number;
    email?: string;
}
function printUserInfo(user: UserInfo): void {
    console.log("Name:", name);
    console.log("Age:", age);
    if (email) {
    console.log("Email:", email);
    }
}

printUserInfo({ name: "Alice", age: 30 });
printUserInfo({ name: "Bob", age: 25, email: "bob@mail.com" });
