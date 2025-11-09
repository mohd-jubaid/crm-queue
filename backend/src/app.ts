import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { errorHandler } from './middleware/errorHandler';
import routes from "./routes";

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ up: true }));
app.use("/api/v1", routes);

app.use(errorHandler);
export default app;
