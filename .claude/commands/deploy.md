Deploy the application to Vercel.

This command is **planning-first** for any real deployment task. Use `planning-with-files` to restore the current plan, add a deployment phase if needed, and log deployment validation before shipping.

Required flow:
1. Read `task_plan.md`, `findings.md`, and `progress.md` if they exist
   - Treat them as generated session artifacts, not repo-owned docs
2. If no planning files exist and the deployment is non-trivial, initialize them first
3. Add or update a deployment phase with:
   - build verification
   - env var verification
   - link/deploy steps
   - post-deploy checks
   - unresolved visual review issues
4. Execute deployment
5. Log the deployment result and output URL in `progress.md`

Steps:
1. Verify the build passes: `pnpm build`
2. If not already linked, run `vercel link` to connect the project
3. Set required environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (for server-side operations)
4. Deploy: `vercel --prod`
5. Output the deployment URL

Deploy arguments: $ARGUMENTS
