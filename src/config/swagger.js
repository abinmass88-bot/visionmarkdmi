const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Volunteer & Event Management API",
      version: "1.0.0",
      description:
        "Production-grade RESTful API with Authentication, RBAC, Automated QR Attendance, Certificates, Portfolios, Leaderboard, Analytics, and Reports.",
      contact: {
        name: "Backend Team",
        email: "support@volunteerhub.com"
      }
    },
    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Local Server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token in format: Bearer <token>"
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ["./src/routes/*.js", "./src/models/*.js"]
};

const swaggerSpec = swaggerJsdoc(options);

const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });
  console.log("[Swagger] API Documentation mounted on /api-docs");
};

module.exports = setupSwagger;
