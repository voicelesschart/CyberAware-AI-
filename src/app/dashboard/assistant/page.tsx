
import { AiAssistant } from '@/components/dashboard/ai-assistant';

export default function AssistantPage() {
  return (
    <div>
        <header className="space-y-2 mb-8">
            <h1 className="text-4xl font-bold font-headline glow-text tracking-wider">
                AI Cybersecurity Assistant
            </h1>
            <p className="text-muted-foreground text-lg">
                Ask me anything about cybersecurity.
            </p>
        </header>
        <AiAssistant />
    </div>
  );
}
