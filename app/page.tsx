import { connection } from "next/server";
import { Suspense } from "react";
import {
  BarbershopSection,
  BarbershopSectionSkeleton,
} from "@/components/organisms/barbershop-section";
import { NextBooking } from "@/components/organisms/next-booking";
import { HomeTemplate } from "@/components/templates/home-template";
import { getCurrentUser } from "@/lib/auth";
import {
  type BarbershopSummary,
  getMostVisited,
  getPopular,
  getRecommended,
} from "@/lib/barbershops";
import { getConfirmedBookings } from "@/lib/bookings";
import { formatToday } from "@/lib/utils";

async function Today() {
  await connection();
  return formatToday(new Date());
}

async function UserNextBooking() {
  const user = await getCurrentUser();
  if (!user) return null;
  const [booking] = await getConfirmedBookings(user.id, 1);
  return booking ? <NextBooking booking={booking} /> : null;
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
      nextBooking={
        <Suspense>
          <UserNextBooking />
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
