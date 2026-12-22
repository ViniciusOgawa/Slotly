import { connection } from "next/server";
import { Suspense } from "react";
import {
  BarbershopSection,
  BarbershopSectionSkeleton,
} from "@/components/organisms/barbershop-section";
import { HomeTemplate } from "@/components/templates/home-template";
import {
  type BarbershopSummary,
  getMostVisited,
  getPopular,
  getRecommended,
} from "@/lib/barbershops";
import { formatToday } from "@/lib/utils";

async function Today() {
  await connection();
  return formatToday(new Date());
}

type SectionProps = {
  title: string;
  compact?: boolean;
  load: () => Promise<BarbershopSummary[]>;
};

async function LoadedSection({ load, ...props }: SectionProps) {
  return <BarbershopSection {...props} barbershops={await load()} />;
}

function Section(props: SectionProps) {
  const { title, compact } = props;
  return (
    <Suspense
      fallback={<BarbershopSectionSkeleton title={title} compact={compact} />}
    >
      <LoadedSection {...props} />
    </Suspense>
  );
}

export default function HomePage() {
  return (
    <HomeTemplate
      today={
        <Suspense>
          <Today />
        </Suspense>
      }
      recommended={
        <Section title="Recomendados" load={getRecommended} compact />
      }
      popular={<Section title="Populares" load={getPopular} />}
      mostVisited={<Section title="Mais Visitados" load={getMostVisited} />}
    />
  );
}
