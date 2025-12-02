const { log } = require("node:console");
const http=require("node:http");
let port=3003;
let employees=[];
let E_id=1;


const httpServer=http.createServer((req,res)=>{
    console.log({req});
    const{url,method}=req;
    console.log({url,method});
     
    if(method==="POST"&&url==="/addEmployee")
    {
        let data='';
       req.on("data",(chunk)=>{
        data+=chunk

       })
       req.on("end",()=>{
        const{E_name,E_salary}=JSON.parse(data)
        employees.push({E_id,E_name,E_salary});
        E_id++;
        console.log("Employees:",employees);

        res.writeHead(201,{'content-type':'application/json'})
        res.write(JSON.stringify({message:"Employee added"}))
        res.end();
       });
       return;
     
    }
    else if(method==="GET"&&url==="/employees")
    {
        res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify(employees));
      return;
    }

});
function listen(){
    return httpServer.listen(port,'127.0.0.1',()=>{
        console.log("Server is running!");
        
    })

}
listen();
