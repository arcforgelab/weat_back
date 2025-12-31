import {ElysiaOpenAPIConfig} from "@elysiajs/openapi";

export const configs = {
    openAPi: {
        path: "/docs",
        documentation: {
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: "http",
                        scheme: "bearer",
                        bearerFormat: "JWT",
                        description: "Bearer {TOKEN}",
                    },
                },
            },
            info: {
                title: "API",
                version: "1.0.0",
                description: "Основное ядро API",
            },
        },
    } as ElysiaOpenAPIConfig<true, "/docs">,
    helmet: {
        csp: {
            defaultSrc: ["'self'"],
            scriptSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://cdn.jsdelivr.net"
            ],
            styleSrc: [
                "'self'",
                "'unsafe-inline'",
                "https://cdn.jsdelivr.net"
            ],
            imgSrc: ["'self'", "data:", "https://cdn.jsdelivr.net"],
            connectSrc: ["'self'"],
        }
    } as Partial<any>,
    prometheus: {
        metricsPath: '/metrics',
        staticLabels: { service: 'file-api' },
        dynamicLabels: {}
    }
}