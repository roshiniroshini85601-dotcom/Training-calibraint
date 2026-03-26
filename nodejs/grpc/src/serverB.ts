import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { ServerInterceptingCall, status } from "@grpc/grpc-js";
const def = protoLoader.loadSync("user.proto");
const obj: any = grpc.loadPackageDefinition(def);


function checkClientIP(methodDescriptor: any, call: any) {
  return new ServerInterceptingCall(call, {
    start: (next: any) => {
      next({
        onReceiveMetadata: (metadata: any, nextMetadata: any) => {

          const clientIP = metadata.get("ip-address")[0];
          console.log("Client IP:", clientIP);

          if (clientIP !== "127.0.0.1") {
            return call.sendStatus({
              code: status.PERMISSION_DENIED,
              details: "Access denied ",
            });
          }

          nextMetadata(metadata);
        },

        onReceiveMessage: (message: any, nextMessage: any) => {
          nextMessage(message);
        }
      });
    }
  });
}

function GetUserDetails(call: any, callback: any) {
  const name = call.request.name;
  const age =call.request.age;
    const istrue =call.request.age;


  console.log("Request received for user:", name);


  callback(null, {
    message: "Details for " + name +" from ServerB",
    age: age,
    istrue:istrue
  });
}
const server = new grpc.Server({
  interceptors: [checkClientIP],
});

server.addService(obj.User.service, {  GetUserDetails });

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  (error, port) => {
    if (error) {
      console.error("Failed to bind port 50051. Is it already in use?", error);
      return;
    }
    console.log(`ServerB running on ${port}`);
  }
);