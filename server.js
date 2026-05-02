const express = require("express");
const axios = require("axios");
const log = require("./logging_middleware/logger");
const sendNotification = require("./notification_app_be/notify");

const app = express();
app.use(express.json());

// 🔐 TOKEN (paste your token)
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuYXZpbnJhdGhvcmUwMzJAZ21haWwuY29tIiwiZXhwIjoxNzc3NzAxNDY4LCJpYXQiOjE3Nzc3MDA1NjgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0MzA0ZjM2Ni1kNWZiLTRlMjQtYTdmMS1hZDc5OWZlNjhiM2UiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJuYXZpbiBrdW1hciBzaW5naCIsInN1YiI6IjhmNmY0YjYzLWI5MjktNGMxOS1hZmFjLWE4NmNjODA4OTM4MCJ9LCJlbWFpbCI6Im5hdmlucmF0aG9yZTAzMkBnbWFpbC5jb20iLCJuYW1lIjoibmF2aW4ga3VtYXIgc2luZ2giLCJyb2xsTm8iOiJyYTIzMTEwMjYwMTAzOTgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiI4ZjZmNGI2My1iOTI5LTRjMTktYWZhYy1hODZjYzgwODkzODAiLCJjbGllbnRTZWNyZXQiOiJNbUZ6YWtGeE5jWkRlc0JlIn0.yu9PJc_3xhmA9SIqVLhuPuEw_K_fJac58H8BaDlunO4";

// 🔥 Logging middleware (MANDATORY)
app.use(async (req, res, next) => {
    await log("backend", "info", "route", `${req.method} ${req.url}`, TOKEN);
    next();
});

// ✅ Test route
app.get("/", (req, res) => {
    res.send("Working with logging");
});

// 🚀 MAIN ROUTE: KNAPSACK + NOTIFICATION
app.get("/schedule", async (req, res) => {
    const headers = {
        Authorization: `Bearer ${TOKEN}`,
    };

    try {
        // 📥 Fetch data
        const depotsRes = await axios.get(
            "http://20.207.122.201/evaluation-service/depots",
            { headers }
        );

        const vehiclesRes = await axios.get(
            "http://20.207.122.201/evaluation-service/vehicles",
            { headers }
        );

        const depots = depotsRes.data.depots;
        const vehicles = vehiclesRes.data.vehicles;

        let result = [];
        let allSelectedTasks = []; // 🔥 collect all tasks

        // 🔥 Solve for each depot
        for (let depot of depots) {
            let capacity = depot.MechanicHours;
            let n = vehicles.length;

            // DP table
            let dp = Array(n + 1)
                .fill(0)
                .map(() => Array(capacity + 1).fill(0));

            // Build DP
            for (let i = 1; i <= n; i++) {
                let wt = vehicles[i - 1].Duration;
                let val = vehicles[i - 1].Impact;

                for (let w = 0; w <= capacity; w++) {
                    if (wt <= w) {
                        dp[i][w] = Math.max(
                            val + dp[i - 1][w - wt],
                            dp[i - 1][w]
                        );
                    } else {
                        dp[i][w] = dp[i - 1][w];
                    }
                }
            }

            // 🔍 Backtrack selected tasks
            let w = capacity;
            let selected = [];

            for (let i = n; i > 0; i--) {
                if (dp[i][w] !== dp[i - 1][w]) {
                    selected.push(vehicles[i - 1]);
                    w -= vehicles[i - 1].Duration;
                }
            }

            // 🔥 Collect all tasks
            allSelectedTasks.push(...selected);

            result.push({
                depotId: depot.ID,
                totalImpact: dp[n][capacity],
                selectedTasks: selected,
            });
        }

        // 🔔 Send notifications once
        await sendNotification(allSelectedTasks, TOKEN);

        // 📝 Log success
        await log("backend", "info", "service", "Schedule generated", TOKEN);

        res.json(result);

    } catch (err) {
        console.log(err.message);

        await log("backend", "error", "handler", "Knapsack error", TOKEN);

        res.status(500).json({ error: "Failed to process schedule" });
    }
});

// 🚀 Server start
app.listen(3000, () => {
    console.log("Server started on port 3000");
});