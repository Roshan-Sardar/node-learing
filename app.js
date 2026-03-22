import http from 'http';

let app = http.createServer((req,res)=>{
    res.end("hello john");
})

app.listen(5000,()=>{
    console.log("server run on port 5000...");
})