import {Elysia, t} from "elysia";

export const healthAPI = new Elysia({
    prefix: '/health',
    tags: ['Health'],
    name: 'Health',
})
    .get('/', async () => ({ status: 200, timestamp: Date.now() }),
        {
            detail: { summary: "Проверка работы", description: "Проверка, что сервис жив" },
            response: { 200: t.Object({ status: t.Number(), timestamp: t.Integer() }) }
        });

