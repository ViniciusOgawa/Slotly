import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  BarbershopLayout,
  BarbershopTemplate,
  BarbershopTemplateSkeleton,
} from "@/components/templates/barbershop-template";
import { getBarbershop } from "@/lib/barbershops";
import { dateInSaoPaulo } from "@/lib/schedule";

type Props = PageProps<"/barbearias/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const barbershop = await getBarbershop((await params).slug);
  if (!barbershop) return { title: "Barbearia não encontrada" };
  return { title: barbershop.name, description: barbershop.description };
}

async function Details({ params }: Pick<Props, "params">) {
  const barbershop = await getBarbershop((await params).slug);
  if (!barbershop) notFound();
  return (
    <BarbershopTemplate
      barbershop={barbershop}
      today={dateInSaoPaulo(new Date())}
    />
  );
}

export default function BarbershopPage({ params }: Props) {
  return (
    <BarbershopLayout>
      <Suspense fallback={<BarbershopTemplateSkeleton />}>
        <Details params={params} />
      </Suspense>
    </BarbershopLayout>
  );
}
