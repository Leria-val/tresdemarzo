import { Sequelize } from "sequelize";
import 'dotenv/config'


const database = process.env.DB
const user = process.env.DBUSER
const password = process.env.DBPASSWORD

//config sqlite
const sequelize = new Sequelize ("aula01-node", "root", "senai",
{
    host: "localhost",
    dialect: "mysql",
    port: 3306
});

async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log("CONEXAO ESTABELECIDA sucesso");
    }   catch (error) {
        console.error("erro ao conectar:", error);
    }
}

testConnection();

export default sequelize;