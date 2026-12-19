import { notFound } from 'next/navigation';
import DomainLayout from '@/components/ui/DomainLayout';
import domainsData from '@/data/domains.json';
import { generateMetadata as createPageMetadata } from '@/lib/seo';

// Define the type for the domain data based on our JSON structure
type DomainData = {
    id: string;
    heroImage: string;
    heroTitle: string;
    heroSubtitle: string;
    heroButtonText: string;
    heroButtonLink: string;
    overviewTitle: string;
    overviewDescription: string;
    whatWeDoDescription: string;
    overviewCards: Array<{
        id: string;
        title: string;
        description: string;
        fullDescription?: string;
        image?: string;
    }>;
};

// Generate static params for all defined domains
export function generateStaticParams() {
    return domainsData.map((domain) => ({
        id: domain.id,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const domain = (domainsData as DomainData[]).find((entry) => entry.id === id);

    if (!domain) {
        return createPageMetadata({
            title: 'Program not found',
            description: 'HAND NGO program information.',
            path: `/domains/${id}`,
        });
    }

    return createPageMetadata({
        title: domain.heroTitle,
        description: domain.heroSubtitle,
        path: `/domains/${id}`,
        image: domain.heroImage,
    });
}

export default async function DomainPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const domain = (domainsData as DomainData[]).find((d) => d.id === id);

    if (!domain) {
        notFound();
    }

    return (
        <DomainLayout
            heroImage={domain.heroImage}
            heroTitle={domain.heroTitle}
            heroSubtitle={domain.heroSubtitle}
            heroButtonText={domain.heroButtonText}
            heroButtonLink={domain.heroButtonLink}
            overviewTitle={domain.overviewTitle}
            overviewDescription={domain.overviewDescription}
            whatWeDoDescription={domain.whatWeDoDescription}
            overviewCards={domain.overviewCards}
        />
    );
}
