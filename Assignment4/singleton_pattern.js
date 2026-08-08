

class Logger {
    static instance;

    constructor() {
        if (Logger.instance) {
            return Logger.instance;
        }

        this.logs = [];
        Logger.instance = this;
    }

    log(message) {
        this.logs.push(message);
        console.log("Log:", message);
    }

    getLogs() {
        return this.logs;
    }

    static getInstance() {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }

        return Logger.instance;
    }
}

const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();

logger1.log("Application started");
logger2.log("User logged in");

console.log("Same Object:", logger1 === logger2);

console.log("Logs:", logger1.getLogs());