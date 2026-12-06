# Deployment after credential exposure

The formerly committed MongoDB credentials, JWT signing key and GitHub OAuth secret must be treated as exposed. Deleting them from the current files does not revoke them or remove Git history.

1. Replace the MongoDB user's password in Atlas (or disable the old user), and update MONGODB_URI in each deployment.
2. Generate a fresh random JWT_SECRET of at least 32 characters in the deployment's secret manager. Redeploy every instance; all existing sessions must sign in again.
3. Revoke the exposed GitHub OAuth secret. Public profile lookup now works without OAuth credentials. If a token is needed for rate limits, use a new least-privilege GITHUB_TOKEN supplied only to the server.
4. Set the environment variables before starting the app. The app intentionally refuses to start with missing required secrets. No .env loader is installed: use your hosting environment or export variables in your shell.
5. Check login, registration and public GitHub profile lookup after deployment. Review provider audit logs for unexpected activity. Do not paste secret values into issues or PRs.

Keep tracked config/default.json and config/production.json empty. Historical copies and forks may retain the old credentials. Coordinate any history rewrite separately after rotation.
