import { Badge, Button, HudCard } from "@/components/ui";

// Temporary foundation smoke-test. Replaced by the real entry redirect
// (/auth if unauthenticated, /dashboard if authenticated) once auth exists.
export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 bg-void p-16">
      <h1 className="font-display text-3xl font-bold text-chalk">
        A/ <span className="text-strike">ASSUMPTR</span>
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary">Issue challenge</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="danger">Stop scan</Button>
        <Button variant="primary" small>
          Small
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="pass">Pass</Badge>
        <Badge variant="fail">Fail</Badge>
        <Badge variant="warn">Warn</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="verified">Verified</Badge>
      </div>

      <HudCard className="w-full max-w-sm">
        <HudCard.Header>Engagement Summary</HudCard.Header>
        <HudCard.Body>
          <p className="font-mono text-sm text-mist">target.example.com</p>
          <p className="mt-2 text-sm text-mist">
            Foundation check: fonts, tokens, and base components are wired up.
          </p>
        </HudCard.Body>
      </HudCard>
    </div>
  );
}
