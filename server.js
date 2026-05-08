const express = require('express');
const cors = require('cors');
const authRouter = require('./Router/auth.routes');
const productRouter = require('./Router/product.routes');
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())



// Routers
app.use(productRouter)
app.use(authRouter)

app.listen(PORT)