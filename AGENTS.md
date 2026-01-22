# AI Agent Instructions for US Cities Ranking

## Automated Workflow

After completing EVERY task, follow this workflow:

1. **Save Prompt**: Save the user's prompt to DESIGN_PROMPTS.md with timestamp
2. **Run Tests**: Execute `npm test`
3. **Build Check**: Run `npm run build`
4. **Type Check**: Run `npm run check`
5. **Commit Changes**: Create focused, descriptive commits
6. **Push to Origin**: Push changes with `git push origin <branch>`

## Development Commands

- `npm run dev` - Start dev server on port 3333
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run check` - TypeScript type checking

## Project Structure

- `/src/routes/` - SvelteKit routes and pages
- `/src/lib/` - Shared utilities and components
- `/src/lib/data/` - City ranking data
- `/tests/` - Test files

## Git Workflow

- Main branch: `master`
- Always run tests before committing
- Use descriptive commit messages

## Key Technologies

- SvelteKit 5 with TypeScript
- Tailwind CSS v4 for styling
- Vitest for testing
- Vercel for deployment
