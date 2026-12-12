import { createFileRoute } from '@tanstack/react-router';
import { TechnologiesPage } from '@/components/site/EngineeringPages';
import { seo } from '@/lib/seo';
export const Route = createFileRoute('/technologies')({ head: () => ({ meta: seo('Technologies — Adriforge engineering toolkit', 'Explore the product, AI and cloud technologies behind Adriforge’s senior engineering approach.') }), component: TechnologiesPage });
