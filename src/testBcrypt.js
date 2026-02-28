const bcrypt = require("bcrypt");

async function testHash() {
  const password = "123456";
  const saltRounds = 10;

  const hashedPassword = await bcrypt.hash(password, saltRounds);

  console.log("Password asli:", password);
  console.log("Password hash:", hashedPassword);
}

testHash();