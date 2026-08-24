const net = require('net');

const HOST = '127.0.0.1';
const PORT = 5000;

const server = net.createServer((socket) => {
    console.log('Client connected');

    socket.on('data', (data) => {
        const message = data.toString();
        console.log('Message from Client:', message);

        // Area Calculator
        const values = message.split(' ');
        const length = Number(values[0]);
        const width = Number(values[1]);

        const area = length * width;

        socket.write('Area = ' + area);
    });

    socket.on('end', () => {
        console.log('Client disconnected');
    });

    socket.on('error', (err) => {
        console.log('Socket Error:', err.message);
    });
});

server.listen(PORT, HOST, () => {
    console.log(`Server is running at ${HOST}:${PORT}`);
});