import { run } from "probot";
import app from "./index";

run(app);
// Probot will automatically look for a .env file in the current directory
// and load the environment variables from there.