import { Probot } from "probot";

export = (app: Probot) => {
  app.on("pull_request.opened", async (context) => {
    const comment = context.issue({
      body: "Veritas analysis initiated. 🤖",
    });

    await context.octokit.issues.createComment(comment);
  });
};