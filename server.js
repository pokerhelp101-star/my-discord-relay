const WebSocket = require("ws");

const server = new WebSocket.Server({
    host: "0.0.0.0",
    port: 3001
});

let clients = [];


server.on("connection", (socket, request) => {

    console.log("Voice client connected from:", request.socket.remoteAddress);

    clients.push(socket);


    socket.on("message", (message) => {

        console.log("Message:", message.toString());


        for (const client of clients) {

            if (
                client !== socket &&
                client.readyState === WebSocket.OPEN
            ) {

                client.send(message.toString());

            }

        }

    });


    socket.on("close", () => {

        clients = clients.filter(c => c !== socket);

        console.log("Client disconnected");

    });

});


console.log("Voice server running on ws://0.0.0.0:3001");