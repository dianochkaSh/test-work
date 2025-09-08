import express, { Express } from 'express';
import config from './config/config';
import connectDB from './db/index';
import routesUser from './routes/user';
const app: Express = express();

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api', routesUser);

app.listen(config.port,()=> {
  console.log(`server running port: ${config.port}`);
});
