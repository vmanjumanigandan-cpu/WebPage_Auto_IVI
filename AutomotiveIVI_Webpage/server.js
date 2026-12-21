
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript'
};

const server = http.createServer((req, res) => {

    const pathname = decodeURIComponent(
        new URL(req.url, 'http://localhost').pathname
    );

    const requestedPath = pathname === '/'
        ? 'index.html'
        : pathname.slice(1);

    const filePath = path.resolve(__dirname, requestedPath);

    if (!filePath.startsWith(__dirname + path.sep)) {
        res.writeHead(403);
        return res.end('Forbidden');
    }

    fs.readFile(filePath, (error, content) => {

        if (error) {
            res.writeHead(404);
            return res.end('File not found');
        }

        const contentType =
            mimeTypes[path.extname(filePath)] ||
            'application/octet-stream';

        res.writeHead(200, {
            'Content-Type': contentType
        });

        res.end(content);

    });

});

server.listen(PORT, () => {
    console.log(`AutoIVI running at http://localhost:${PORT}`);
});
