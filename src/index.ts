import { Probot } from "probot";

export = (app: Probot) => {
  app.on("pull_request.opened", async (context) => {
    // Post a comment to acknowledge the event
    const acknowledgementComment = context.issue({
      body: "Veritas analysis initiated. Fetching changed files... 🤖",
    });
    await context.octokit.issues.createComment(acknowledgementComment);

    // Get the list of files changed in the pull request
    const files = await context.octokit.pulls.listFiles(context.pullRequest());

    // Log the filenames to our server's console for now
    console.log("Files changed in this PR:");
    for (const file of files.data) {
      console.log(file.filename);
    }
  });
};