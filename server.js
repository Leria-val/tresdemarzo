// Importando express
import express, {json} from "express";
import './database/sqlConnection.js'
import productRouter from "./routes/productRouter.js"
import categoryRouter from "./routes/categoryRoutes.js";

import 'dotenv/config'

const PORT = process.env.PORT || 3000;
const app = express();

app.use(json());
app.use('/products', productRouter); 
app.use('/categories', categoryRouter); 
  


app.listen(PORT, () => {
    console.log(`SERVIDOR RODANDO ${PORT}, http://localhost:${PORT}`)
});