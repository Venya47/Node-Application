const { Sequelize, DataTypes } = require("sequelize");

// 1️⃣ DB connection
const sequelize = new Sequelize("vtest", "root", "root123", {
  host: "localhost",
  dialect: "mysql"
});

// 2️⃣ Model (Table) define
const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING
  },
  age: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: "users",
  timestamps: false
});

// 3️⃣ Main function
async function run() {
  try {
    // connect DB
    await sequelize.authenticate();
    console.log("DB connected");

    // create table
    await sequelize.sync(); 
    console.log("Table created");

    // 4️⃣ Insert 2 records
    await User.create({ name: "Venya", age: 20 });
    await User.create({ name: "Bala", age: 25 });

    console.log("Records inserted");

  } catch (error) {
    console.error(error);
  } finally {
    await sequelize.close();
  }
}

run();