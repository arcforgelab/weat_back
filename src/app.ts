import Elysia from "elysia";
import {env} from "@app/env";
import {healthAPI} from "@app/modules";
import {docsGuard} from "@app/plugins/docs-guard";
import openapi from "@elysiajs/openapi";
import cors from "@elysiajs/cors";
import {configs} from "@app/configs";
import {elysiaHelmet} from "elysiajs-helmet";
import {opentelemetry} from "@elysiajs/opentelemetry";
import prometheusPlugin from 'elysia-prometheus'
import {elysiaXSS} from "elysia-xss";

new Elysia({
    prefix: "/v1",
    normalize: true,
    aot: true,
    strictPath: true,
    serve: {
        maxRequestBodySize: 1024 * 1024 * 1024 * 12  // 256MB
    }
})
    .use(elysiaHelmet(configs.helmet))
    .use(cors({ origin: true, credentials: true }))
    .use(elysiaXSS({as: "global"}))
    .use(opentelemetry())
    .use(prometheusPlugin(configs.prometheus))
    .use(docsGuard)
    .use(openapi(configs.openAPi))
    .group('/api', (app) => {
        app.use(healthAPI)
        return app
    })
    .listen(env.PORT, (server) => {
        console.info(`API файлов запущено на ${server.hostname}:${server.port}`);
        console.info(`OpenAPI запущен на ${server.hostname}:${server.port}/docs`);
        console.info(`Метрики запущены на ${server.hostname}:${server.port}/metrics`);
    });