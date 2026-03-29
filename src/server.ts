import http from 'http';
import router from './router';
import './routes';

const PORT = Number(process.env.PORT ?? 3000);

const server = http.createServer(async (req, res) => {
    try {
        await router.handle(req, res);
    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Internal server error' }));
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
