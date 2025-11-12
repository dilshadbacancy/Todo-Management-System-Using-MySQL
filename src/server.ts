import expres from 'express';
import { config } from './config/config';
import { textConnection } from './config/database';
import userRoutes from "./routes/user.route";
import todoRoutes from "./routes/todo.routes";


const app = expres();

app.use(expres.json());

const PORT = config.server.port;

app.use("/api/users", userRoutes);
app.use("/api/todos", todoRoutes);


(async () => {
    await textConnection()
})()

app.listen(PORT, () => {
    console.log("Server is running" + `${PORT}`);

})