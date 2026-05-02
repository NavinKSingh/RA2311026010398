const log = require("../logging_middleware/logger");

const sendNotification = async (tasks, TOKEN) => {
    try {
        for (let task of tasks) {
            console.log(`Reminder: Task ${task.TaskID} scheduled`);
        }

        await log("backend", "info", "service", "Notifications sent", TOKEN);

    } catch (err) {
        await log("backend", "error", "service", "Notification error", TOKEN);
    }
};

module.exports = sendNotification;