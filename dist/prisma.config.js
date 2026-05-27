"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const config_1 = require("prisma/config");
const migrationUrl = process.env['DIRECT_URL'] || 'postgresql://dummy:dummy@localhost:5432/dummy';
exports.default = (0, config_1.defineConfig)({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations",
    },
    datasource: {
        url: migrationUrl,
    },
});
//# sourceMappingURL=prisma.config.js.map