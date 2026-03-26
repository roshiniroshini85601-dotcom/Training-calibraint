import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import express from "express";

const def = protoLoader.loadSync("user.proto");
const obj: any = grpc.loadPackageDefinition(def);

const client = new obj.User(
  "0.0.0.0:50051",
  grpc.credentials.createInsecure()
);

const app = express();
app.use(express.json());

app.get("/user/:name/:age/:istrue", (req, res) => {
  const name = req.params.name;
  const age = req.params.age;
    const istrue = req.params.age;

  
  const metadata = new grpc.Metadata();
  metadata.set("ip-address", "127.0.0.1");

  client.GetUserDetails({ name ,age,istrue}, metadata, (err: any, response: any) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "GRPC Error", details: err.message || err });
    } else {
      console.log(response);
      res.status(200).json(response);
    }
  });
});

app.listen(3000, () => {
  console.log("Server1 running on http://localhost:3000");
});