"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
try {
    dotenv_1.default.config({
        path: path_1.default.join(process.cwd(), '.env.local'),
    });
}
catch (error) {
    console.log('No .env.local file found, using environment variables');
}
exports.default = {
    env: process.env.NODE_ENV,
    port: process.env.PORT,
    db: {
        uri: process.env.DB_URI,
        name: process.env.DB_NAME,
    },
    jwt: {
        jwt_secret: process.env.JWT_SECRET,
        jwt_expires_in: process.env.JWT_EXPIRES_IN,
        jwt_refresh_secret: process.env.JWT_REFRESH_SECRET,
        jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN,
    },
    mail_config: {
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        user: process.env.EMAIL_USER,
        password: process.env.EMAIL_PASSWORD,
    },
    google_oauth: {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        redirectUri: process.env.GOOGLE_REDIRECT_URI,
    },
    bcrypt_salt_round: 12,
    client: {
        url: process.env.CLIENT_URL,
    },
};
//# sourceMappingURL=index.js.map