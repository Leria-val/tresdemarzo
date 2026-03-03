import { Sequelize } from "sequelize";

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite"
});

async function connect() {
  try {
    await sequelize.authenticate();
    console.log("CONEXÃO ESTABELECIDA COM SUCESSO");
  } catch (error) {
    console.error("Erro ao conectar:", error);
  }
}

export { sequelize, connect };