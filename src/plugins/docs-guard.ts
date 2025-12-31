import {Elysia, status} from "elysia";
import { env } from "@app/env";

const DOC_PREFIXES = ["/v1/docs"]; // покрываем UI и JSON

function unauthorized(set: any) {
    set.status = 401;
    set.headers["WWW-Authenticate"] = 'Basic realm="docs", charset="UTF-8"';
    throw status(401, { status: 401, message: "Не авторизован" });
}

export const docsGuard = new Elysia({ name: "docs.guard" })
    .onBeforeHandle(({ request, set }) => {
        const { pathname } = new URL(request.url);
        // пропускаем всё, кроме docs/openapi
        if (
            !DOC_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))
        )
            return;

        const header = request.headers.get("authorization") || "";
        if (!header.startsWith("Basic ")) return unauthorized(set);

        // "Basic base64(user:pass)"
        const raw = Buffer.from(header.slice(6), "base64").toString("utf8");
        const i = raw.indexOf(":");
        if (i < 0) return unauthorized(set);
        const user = raw.slice(0, i);
        const pass = raw.slice(i + 1);

        if (user !== env.DOCS_USER || pass !== env.DOCS_PASS)
            return unauthorized(set);
        // ок — пускаем дальше
    })
    .as("global");
