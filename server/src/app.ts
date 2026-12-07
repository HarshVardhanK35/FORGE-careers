import express, { NextFunction, Request, Response } from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import path from "path";

import healthRouter from "./routes/health";
import authRouter from "./routes/auth";
import profileRouter from "./routes/profile";
import settingsRouter from "./routes/settings";
import resumesRouter from "./routes/resumes";
import jobsRouter from "./routes/jobs";
import applicationsRouter from "./routes/applications";
import resumeChecksRouter from "./routes/resumeChecks";
import jobMatchesRouter from "./routes/jobMatches";
import castwiseRouter from "./routes/castwise";
import dsaRouter from "./routes/dsa";
import practiceRouter from "./routes/practice";
import roadmapRouter from "./routes/roadmap";
import testsRouter from "./routes/tests";
import todayRouter from "./routes/today";
import timeRouter from "./routes/time";

import { NODE_ENV } from "./config/env";

export function createApp({ serveClient = NODE_ENV === "production", trustProxy = NODE_ENV === "production" ? 1 : false }: {
  serveClient?: boolean;
  trustProxy?: number | boolean;
} = {}) {
  const app = express();

  // Render uses one trusted proxy; the function adapter supplies its own connecting address.
  app.set("trust proxy", trustProxy);

  // Security headers on every answer. The policy lets the page load only from its own address: no outside
  // scripts, no outside styles, no framing by other sites. Style attributes (style={{...}} in React) need one exception.
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'"],
          styleSrcAttr: ["'unsafe-inline'"],
          imgSrc: ["'self'", "data:"],
          connectSrc: ["'self'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          frameAncestors: ["'none'"],
          // forces https for everything the page loads: right on Render, but it would break http://localhost
          upgradeInsecureRequests: process.env.RENDER ? [] : null,
        },
      },
    })
  );

  app.use(express.json());
  app.use(cookieParser());
  app.use("/api", (_req, res, next) => { res.set("Cache-Control", "no-store"); next(); });

  const api = express.Router();

  api.use("/health", healthRouter);
  api.use("/auth", authRouter);
  api.use("/profile", profileRouter);
  api.use("/settings", settingsRouter);
  api.use("/resumes", resumesRouter);
  api.use("/jobs", jobsRouter);
  api.use("/applications", applicationsRouter);
  api.use("/resume-checks", resumeChecksRouter);
  api.use("/job-matches", jobMatchesRouter);
  api.use("/castwise", castwiseRouter);
  api.use("/dsa", dsaRouter);
  api.use("/practice", practiceRouter);
  api.use("/roadmap", roadmapRouter);
  api.use("/tests", testsRouter);
  api.use("/today", todayRouter);
  api.use("/time", timeRouter);

  app.use("/api", api);

  // an unknown /api address answers in JSON, never with the page
  app.use("/api", (_req, res) => {
    res.status(404).json({ message: "Not found" });
  });

  // In production this one server also serves the built client, so the page and the API share one address.
  if (serveClient) {
    const clientDist = path.resolve(__dirname, "../../client/dist");
    app.use(express.static(clientDist));
    // any other address is a client route (/jobs, /skills ...): the page opens and React decides what to show
    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(clientDist, "index.html"));
    });
  }

  // An unknown address answers with plain JSON instead of the Express default page.
  app.use((_req, res) => {
    res.status(404).json({ message: "Not found" });
  });

  // The last stop for any error. It answers with a short plain message and logs only where the error happened:
  // never the request body, the query, the error message or any user text (a resume could be in them).
  app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
    const known = error as { type?: string; name?: string; stack?: string };
    const status = known.type === "entity.parse.failed" ? 400 : known.type === "entity.too.large" ? 413 : 500;

    console.log(
      JSON.stringify({
        error: {
          method: req.method,
          path: req.path,
          status,
          name: known.name ?? "Error",
          // the lines after the first one of a stack are file names and line numbers only
          where: (known.stack ?? "").split("\n").slice(1, 4).map((line) => line.trim()),
        },
      })
    );

    if (res.headersSent) {
      next(error); // the answer was already started: let Express close it
      return;
    }
    res.status(status).json({ message: status === 500 ? "Something went wrong" : "Invalid request" });
  });

  return app;
}

export default createApp();
