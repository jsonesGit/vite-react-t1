import { Hono } from "hono";
const app = new Hono<{ Bindings: Env }>();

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
        const ip =
            c.req.header("CF-Connecting-IP") ??
            c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ??
            new Date().getTime()+'';
     
            
            await c.env.kv1.put("ip", ip);
            log.debug(`ip: ${ip} `)
             return c.json({ status: "ok" });
        }   catch (error: any) {
            log.error(error.mesage)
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
        log.error(error.mesage)
        return c.json({ status: "error" });
    }
 

})

export default app;
