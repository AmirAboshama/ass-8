import dotenv from "dotenv"
import path from "path"
export const NODE_ENV =process.env.NODE_ENV||"dev"
const envpath={
    dev:path.resolve("./config/.env.dev"),
    prod: path.resolve("./config/.env.prod")
}

dotenv.config({ path: envpath[NODE_ENV]||envpath.dev })
export const serverport=process.env.PORT || 5000
export const db_url_atlas=process.env.db_url_atlas
export const db_name=process.env.db_name
