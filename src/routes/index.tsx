import { createFileRoute } from '@tanstack/react-router';
import { CommandConsole } from '@/components/command-console';

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { tab?: string; priority?: string; q?: string } => ({
    ...(typeof search['tab'] === 'string' ? { tab: search['tab'] } : {}),
    ...(typeof search['priority'] === 'string' ? { priority: search['priority'] } : {}),
    ...(typeof search['q'] === 'string' ? { q: search['q'] } : {}),
  }),
  head: () => ({ meta: [
    { title: 'VANI 100 | Nepal Police Command Console' },
    { name: 'description', content: 'Nepal Police emergency dispatch workspace for incident triage, operator coordination, and operational oversight.' },
    { property: 'og:title', content: 'VANI 100 | Nepal Police Command Console' },
    { property: 'og:description', content: 'A unified emergency dispatch and operational oversight workspace for Nepal Police.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: CommandConsole,
});
