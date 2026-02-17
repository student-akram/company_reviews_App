const express=require('express');
const cors=require('cors');
const app=express();
const sequelize=require('./config/database');
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
// Routes
const reviewRoutes = require("./routes/reviewRoutes");
app.use(reviewRoutes);

// Sync DB
sequelize.sync().then(()=>{
  console.log("DB synced");
  app.listen(3000,()=>console.log("Server running on 3000"));
});