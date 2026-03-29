import { IncomingMessage, ServerResponse } from 'http';

type Handler = (req: IncomingMessage & any, res: ServerResponse) => Promise<void> | void;

function createRouter() {
    const routes: { method: string; path: string; handler: Handler }[] = [];

    function get(path: string, handler: Handler) {
        routes.push({ method: 'GET', path, handler });
    }

    function post(path: string, handler: Handler) {
        routes.push({ method: 'POST', path, handler });
    }

    function put(path: string, handler: Handler) {
        routes.push({ method: 'PUT', path, handler });
    }

    function del(path: string, handler: Handler) {
        routes.push({ method: 'DELETE', path, handler });
    }

    async function handle(req: IncomingMessage, res: ServerResponse) {
        const url = new URL(req.url ?? '', `http://${req.headers.host ?? 'localhost'}`);
        const pathname = url.pathname;
        const method = (req.method ?? 'GET').toUpperCase();

        (req as any).query = Object.fromEntries(url.searchParams.entries());
        (req as any).params = {};

        if (['POST', 'PUT', 'PATCH'].includes(method)) {
            try {
                let body = '';
                for await (const chunk of req) body += chunk;
                (req as any).body = body ? JSON.parse(body) : {};
            } catch {
                (req as any).body = {};
            }
        }

        for (const r of routes) {
            if (r.method !== method) continue;
            const routeSegments = r.path.split('/').filter(Boolean);
            const pathSegments = pathname.split('/').filter(Boolean);
            if (routeSegments.length !== pathSegments.length) continue;
            let matched = true;
            const params: Record<string, string> = {};
            for (let i = 0; i < routeSegments.length; i++) {
                const rs = routeSegments[i];
                const ps = pathSegments[i];
                if (rs.startsWith(':')) params[rs.slice(1)] = decodeURIComponent(ps);
                else if (rs !== ps) {
                    matched = false;
                    break;
                }
            }
            if (!matched) continue;
            (req as any).params = params;
            try {
                await r.handler(req as any, res);
            } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Internal server error' }));
            }
            return;
        }

        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Not found' }));
    }

    return { get, post, put, delete: del, handle };
}

const router = createRouter();
export default router;
export { router };

