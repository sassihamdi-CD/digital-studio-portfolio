import { createFileRoute } from '@tanstack/react-router';
import { ApproachPage } from '@/components/site/EngineeringPages';
import { seo } from '@/lib/seo';
export const Route = createFileRoute('/approach')({ head: () => ({ meta: seo('Our approach — Adriforge B2B delivery', 'Discover how Adriforge defines scope, engineers software and transfers knowledge through direct senior collaboration.') }), component: ApproachPage });
