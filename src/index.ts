import { logger } from "./setup/logging";
import { web } from "./setup/web";
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 8000
web.listen(PORT, () => {
    logger.info(`Server is running on http://localhost:${PORT} || http://127.0.0.1:${PORT} 🚀`);
})