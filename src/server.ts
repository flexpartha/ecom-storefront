import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { request as httpRequest, type IncomingHttpHeaders } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');
const backendBaseUrl = new URL(
  process.env['BACKEND_URL'] ?? 'https://ecom-backend-latest-wtxi.onrender.com',
);
const hopByHopHeaders = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
]);

const app = express();
// app.use((req, res, next) => {
//   console.log('Host:', req.headers.host);
//   console.log('Origin:', req.headers.origin);
//   next();
// });
const angularApp = new AngularNodeAppEngine({
  allowedHosts: [
    'localhost',
    'ecom-storefront-flame.vercel.app'
  ],
  
});

app.use('/api', (req, res) => {
  const targetUrl = new URL(req.originalUrl, backendBaseUrl);
  const headers: IncomingHttpHeaders = { ...req.headers, host: targetUrl.host };

  for (const header of hopByHopHeaders) {
    delete headers[header];
  }

  const proxyRequest = (targetUrl.protocol === 'https:' ? httpsRequest : httpRequest)(
    targetUrl,
    { method: req.method, headers },
    (upstreamResponse) => {
      res.statusCode = upstreamResponse.statusCode ?? 502;
      for (const [name, value] of Object.entries(upstreamResponse.headers)) {
        if (value !== undefined && !hopByHopHeaders.has(name.toLowerCase())) {
          res.setHeader(name, value);
        }
      }
      upstreamResponse.pipe(res);
    },
  );

  proxyRequest.on('error', (error) => {
    console.error('Backend API proxy failed', error);
    if (!res.headersSent) {
      res.status(502).json({ message: 'Backend API unavailable' });
    } else {
      res.destroy(error);
    }
  });

  req.pipe(proxyRequest);
});

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
