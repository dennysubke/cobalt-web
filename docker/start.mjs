import cluster from 'node:cluster';
import { globSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import api from './src/cobalt.js';

// Workers run the upstream API entry point too. Only the primary owns the web port.
if (cluster.isPrimary) {
    if (!process.env.API_URL) throw new Error('API_URL is required');

    const root = fileURLToPath(new URL('./web/build/', import.meta.url));
    const web = express();
    web.disable('x-powered-by');
    web.use((_req, res, next) => {
        res.set('Cross-Origin-Opener-Policy', 'same-origin');
        res.set('Cross-Origin-Embedder-Policy', 'require-corp');
        next();
    });

    // Use the same API and tunnel handlers on both the web origin and the raw API port.
    web.use('/api', api);
    web.get('/tunnel', api);

    // Some generated pages share their names with directories (e.g. /settings).
    for (const file of globSync('**/*.html', { cwd: root })) {
        if (file === 'index.html' || file === '404.html') continue;
        web.get(`/${file.slice(0, -5)}`, (_req, res) => res.sendFile(join(root, file)));
    }
    web.use(express.static(root));
    web.use((_req, res) => res.status(404).sendFile(join(root, '404.html')));
    web.listen(9001, '0.0.0.0');
}
