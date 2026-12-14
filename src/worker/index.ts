import { Hono, type Context } from "hono";
const app = new Hono<{ Bindings: Env }>();

function getClientIp(c: Context<{ Bindings: Env }>): string {
    const forwarded = c.req.header("x-forwarded-for");
    const host = c.req.header("host") ?? "";
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    return (
        c.req.header("cf-connecting-ip") ||
        c.req.header("x-real-ip") ||
        (forwarded ? forwarded.split(",")[0].trim() : "") ||
        (isLocal ? "127.0.0.1" : "unknown")
    );
}

const log={
    info: (msg: string) => console.log(`[INFO] ${new Date().toLocaleString()} ${msg}`),
    error: (msg: string) => console.log(`[ERROR] ${new Date().toLocaleString()} ${msg}`),
    debug: (msg: string) => console.log(`[DEBUG] ${new Date().toLocaleString()} ${msg}`),
    warn: (msg: string) => console.log(`[WARN] ${new Date().toLocaleString()} ${msg}`),
 


}

app.get("/api/", (c) => {
      log.debug("/api/")

    return c.json({ name: "Cloudflare " + new Date().getTime() })
});

/**
 * Collect IP
 *  收集访问者的IP 保存在  cloudflare KV  kv1 key=ip
 */
app.get("/api/collect/", async (c) => {
        try {
        const ip = getClientIp(c);
            await c.env.kv1.put("ip", ip);
            log.debug(`ip: ${ip} `)
             return c.json({ status: "ok", ip });
        }   catch (error: any) {
            log.error(error.message)
            return c.json({ status: "error" });
        }
});
/**
 * Get IP
 *  获取访问者的IP
 * 从 cloudflare KV  kv1 key=ip
 * 
 * */
app.get("/api/getIp/", async (c) => {
    log.debug("/api/getIp/")
    try{
        const ip = await c.env.kv1.get("ip");
        return c.json({status: "ok" ,ip });
    }catch (error: any) {
        log.error(error.message)
        return c.json({ status: "error" });
    }
})

export default app;
