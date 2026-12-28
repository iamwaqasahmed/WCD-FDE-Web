export function isHostedEnvironment(): boolean {
  return Boolean(process.env.VERCEL);
}
