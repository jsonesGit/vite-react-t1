import { Hono, type Context } from "hono";
const app = new Hono<{ Bindings: Env }>();

const now = (d = new Date()) =>
  d.toLocaleString('sv-SE').replace('T', ' ');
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
    info: (msg: string) => console.log(`[INFO] ${now()} ${msg}`),
    // debug: (msg: string) => console.log(`[DEBUG] ${now()} ${msg}`),
    debug: (msg: string) => msg,
    error: (msg: string) => console.error(`[ERROR] ${now()} ${msg}`),
    warn: (msg: string) => console.warn(`[WARN] ${now()} ${msg}`),
}

app.get("/api/test", (c) => {
      log.debug("/api/")
      const name = "Test "+ new Date().getTime() ;
    return c.json({  name })
});

/**
 * Collect IP
 *  收集访问者的IP 保存在  cloudflare KV  kv1 key=ip
 */
app.get("/api/collect", async (c) => {
        try {
        const ip = getClientIp(c);
            await c.env.kv1.put("ip", ip);
            await c.env.kv1.put("ip-update-time", new Date().getTime()+'' ) ;
            log.debug(`ip: ${ip} `)
             return c.json({ status: "ok", ip });
         }   catch (error) {
             log.error(error instanceof Error ? error.message : String(error))
            return c.json({ status: "error" });
        }
});
/**
 * Get IP
 *  获取访问者的IP
 * 从 cloudflare KV  kv1 key=ip
 * 
 * */
app.get("/api/getIp", async (c) => {
    log.debug("/api/getIp")
    try{
        const ip = await c.env.kv1.get("ip");
        const updateTime= Number.parseInt(  await c.env.kv1.get ("ip-update-time", { type: "json" })??'',10  ) ||0 ;
        log.debug(`ip: ${ip} , updateTime: ${updateTime}`)

        return c.json({status: "ok" ,ip , updateTime});
    }catch (error) {
        log.error(error instanceof Error ? error.message : String(error))
        return c.json({ status: "error" });
    }
})

export default app;
