import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
mongoose.set('strictQuery', true);
import app from './app';

mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then(() => {
        console.log('MongoDB connection succeed');
        const PORT = process.env.PORT ?? 3004;
        app.listen(PORT, () => {
            console.info(`The server is running successfully on port: ${PORT}`);
            console.info(`Admin panel: http://localhost:${PORT}/admin \n`);
        });
    })
    .catch((err) => console.log('ERROR on connection MongoDB', err));
