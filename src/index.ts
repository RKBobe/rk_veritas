import { Probot } from "probot";
import { Buffer } from "buffer";

export = (app: Probot) => {
  app.on("pull_request.opened", async (context) => {
    // Get the list of files changed in the pull request
    const files = await context.octokit.pulls.listFiles(context.pullRequest());

    for (const file of files.data) {
      // We only care about typescript or javascript files
      if (!file.filename.endsWith(".ts") && !file.filename.endsWith(".js")) {
        continue;
      }

      // Get the content of the file
      const contentResponse = await context.octokit.repos.getContent(
        context.repo({ path: file.filename })
      );

      // Ensure the content is valid before proceeding
      if (!("content" in contentResponse.data)) {
        continue;
      }

      const fileContent = Buffer.from(
        contentResponse.data.content,
        "base64"
      ).toString("utf-8");
      
      const lines = fileContent.split("\n");

      // Simple analysis: Check each line for the word "TODO"
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes("TODO")) {
          // Post a line-specific review comment
          await context.octokit.pulls.createReviewComment(
            context.pullRequest({
              path: file.filename,
              body: "Veritas Alert: A 'TODO' was found. Please address this before merging.",
              line: i + 1, // Line numbers are 1-based
              commit_id: context.payload.pull_request.head.sha,
            })
          );
        }
      }
    }
  });
};