require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Connect to MongoDB Database
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(
      `===================================================\n` +
      ` 🚀 Server running in ${process.env.NODE_ENV || "development"} mode\n` +
      ` 📡 Listening on PORT: ${PORT}\n` +
      ` 📄 Swagger Docs available at: http://localhost:${PORT}/api-docs\n` +
      `===================================================`
    );
  });

  // Handle unhandled rejection / uncaught exceptions gracefully
  process.on("unhandledRejection", (err) => {
    console.error(`[Unhandled Rejection] Error: ${err.message}`);
    server.close(() => process.exit(1));
  });

  process.on("uncaughtException", (err) => {
    console.error(`[Uncaught Exception] Error: ${err.message}`);
    process.exit(1);
  });
};

startServer();
