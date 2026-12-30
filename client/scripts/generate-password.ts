import argon2 from "argon2";

async function main() {
    const password = "Admin@123";

    const hash = await argon2.hash(password);

    console.log("Password hash:", hash);
}

main();