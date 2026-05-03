import express from 'express'
import mobileRoute from './routers/mobileRoute.js';
import laptopRoute from './routers/laptopRoute.js';
import userRoute from './routers/userRoute.js';

const app = express();
const PORT = 4500;

app.use(`/product/mobile`, mobileRoute)
app.use(`/product/laptop`, laptopRoute)
app.use(`/user`, userRoute)

app.listen(PORT, () => {
     console.log(`Server started on http://localhost:${PORT}`)
})