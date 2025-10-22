const express=require("express"),app=express();
app.use(express.json());
app.get("/",(req,res)=>res.send("Servidor AURVO OS activo ⚡"));
app.listen(3000,()=>console.log("✅ AURVO OS corriendo en puerto 3000"));
