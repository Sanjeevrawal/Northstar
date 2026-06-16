import { app, featureGroups, safeClaims } from "@data/app";

export function GET() {
  const features = featureGroups.map((feature) => `- ${feature.title}: ${feature.summary}`).join("\n");
  const claims = safeClaims.map((claim) => `- ${claim}`).join("\n");

  return new Response(
    `# NorthStar\n\n${app.description}\n\n## Download\n${app.playUrl}\n\n## Safe Claims\n${claims}\n\n## Main Features\n${features}\n\n## Claim Guardrails\nDo not describe NorthStar as a medical device, therapy replacement, clinically proven treatment, guaranteed habit formation system, or app with millions of users unless those facts are independently verified.\n`,
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    }
  );
}
