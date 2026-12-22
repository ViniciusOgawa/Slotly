import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../lib/generated/prisma/client";
import type { ServiceCategory } from "../lib/generated/prisma/enums";

// Dados fictícios. Pode rodar mais de uma vez sem duplicar registros.
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const shops: {
  slug: string;
  name: string;
  address: string;
  visits: number;
  ratings: number[];
  isRecommended?: boolean;
}[] = [
  { slug: "vintage-barber", name: "Vintage Barber", address: "Avenida São Sebastião, 357, São Paulo", visits: 310, ratings: [5, 5, 5, 5], isRecommended: true },
  { slug: "homem-elegante", name: "Homem Elegante", address: "Rua Projetada, 529, São Paulo", visits: 280, ratings: [5, 5, 4, 5], isRecommended: true },
  { slug: "classica-cortez", name: "Clássica Cortez", address: "Rua Castro Alves, 331, São Paulo", visits: 190, ratings: [5, 5, 5], isRecommended: true },
  { slug: "los-barberos", name: "Los Barberos", address: "Rua Sete de Setembro, 428, São Paulo", visits: 240, ratings: [5, 4, 5, 5, 5] },
  { slug: "cadeira-de-couro", name: "Cadeira de Couro", address: "Rua Augusta, 1210, São Paulo", visits: 150, ratings: [5, 5, 4, 5, 4] },
  { slug: "navalha-de-ouro", name: "Navalha de Ouro", address: "Rua dos Pinheiros, 842, São Paulo", visits: 330, ratings: [5, 4, 5, 4, 5] },
  { slug: "barbershop-central", name: "Barbershop Central", address: "Praça da República, 76, São Paulo", visits: 120, ratings: [4, 5, 5, 5, 4] },
  { slug: "estilo-urbano", name: "Estilo Urbano", address: "Rua Oscar Freire, 615, São Paulo", visits: 260, ratings: [5, 5, 5, 4, 5] },
  { slug: "barbearia-classica", name: "Barbearia Clássica", address: "Rua Vergueiro, 2045, São Paulo", visits: 170, ratings: [4, 4, 5, 5] },
  { slug: "los-gringos", name: "Los Gringos", address: "Rua Harmonia, 188, São Paulo", visits: 420, ratings: [5, 5, 5] },
  { slug: "barba-e-cia", name: "Barba & Cia", address: "Rua Tuiuti, 964, São Paulo", visits: 390, ratings: [5, 4, 5] },
  { slug: "corte-nobre", name: "Corte Nobre", address: "Avenida Paulista, 1500, São Paulo", visits: 370, ratings: [4, 5] },
  { slug: "salao-imperial", name: "Salão Imperial", address: "Rua Haddock Lobo, 720, São Paulo", visits: 350, ratings: [5, 5] },
];

const services: {
  name: string;
  description: string;
  category: ServiceCategory;
  priceInCents: number;
}[] = [
  { name: "Corte de Cabelo", description: "Estilo personalizado com as últimas tendências.", category: "CABELO", priceInCents: 5000 },
  { name: "Barba", description: "Modelagem completa para destacar sua masculinidade.", category: "BARBA", priceInCents: 4500 },
  { name: "Pezinho", description: "Acabamento perfeito para um visual renovado.", category: "ACABAMENTO", priceInCents: 2000 },
  { name: "Sobrancelha", description: "Expressão acentuada com modelagem precisa.", category: "SOBRANCELHA", priceInCents: 2500 },
  { name: "Massagem", description: "Relaxe e renove com nossos tratamentos revitalizantes.", category: "MASSAGEM", priceInCents: 3500 },
  { name: "Hidratação", description: "Fios hidratados, macios e brilhantes.", category: "HIDRATACAO", priceInCents: 3000 },
];

const at = (hour: number) => hour * 60;
const openingHours = [
  ...[2, 3, 4, 5].map((weekday) => ({ weekday, opensAt: at(9), closesAt: at(21) })),
  { weekday: 6, opensAt: at(8), closesAt: at(17) },
];

async function main() {
  const users = await Promise.all(
    [1, 2, 3, 4, 5].map((n) =>
      prisma.user.upsert({
        where: { email: `cliente${n}@example.com` },
        update: {},
        create: { name: `Cliente ${n}`, email: `cliente${n}@example.com` },
      }),
    ),
  );

  for (const [index, { ratings, ...shop }] of shops.entries()) {
    const data = {
      ...shop,
      isRecommended: shop.isRecommended ?? false,
      imageUrl: `/images/${shop.slug}.webp`,
      phones: ["(11) 5555-0100", "(11) 5555-0101"],
      description: `Bem-vindo à ${shop.name}, onde tradição encontra estilo. Nossa equipe de mestres barbeiros transforma cortes de cabelo e barbas em obras de arte. Em um ambiente acolhedor, promovemos confiança, estilo e uma comunidade unida.`,
    };
    const { id: barbershopId } = await prisma.barbershop.upsert({
      where: { slug: shop.slug },
      update: data,
      create: data,
    });

    // Nem toda barbearia oferece massagem e hidratação, para o filtro fazer sentido.
    const offered = index % 2 === 0 ? services : services.slice(0, 4);
    await prisma.service.createMany({
      data: offered.map((service) => ({ ...service, barbershopId })),
      skipDuplicates: true,
    });
    await prisma.openingHours.createMany({
      data: openingHours.map((hours) => ({ ...hours, barbershopId })),
      skipDuplicates: true,
    });
    await prisma.review.createMany({
      data: ratings.map((rating, i) => ({ rating, barbershopId, userId: users[i].id })),
      skipDuplicates: true,
    });
  }
  console.log(`${shops.length} barbearias de exemplo prontas.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
