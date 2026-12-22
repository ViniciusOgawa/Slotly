import type { Metadata } from "next";
import { Suspense } from "react";
import { Button } from "@/components/atoms/button";
import { Skeleton } from "@/components/atoms/skeleton";
import { BookingList } from "@/components/organisms/booking-list";
import { LoginModal } from "@/components/organisms/login-modal";
import { BookingsTemplate } from "@/components/templates/bookings-template";
import { getCurrentUser } from "@/lib/auth";
import { getConfirmedBookings, getFinishedBookings } from "@/lib/bookings";

export const metadata: Metadata = { title: "Agendamentos" };

async function Bookings() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="text-muted text-sm">
          Entre na sua conta para ver seus agendamentos.
        </p>
        <LoginModal trigger={<Button>Fazer login</Button>} />
      </div>
    );
  }
  const [confirmed, finished] = await Promise.all([
    getConfirmedBookings(user.id),
    getFinishedBookings(user.id),
  ]);
  return <BookingList confirmed={confirmed} finished={finished} />;
}

export default function BookingsPage() {
  return (
    <BookingsTemplate>
      <Suspense
        fallback={
          <div className="grid max-w-[480px] gap-3" aria-busy>
            <Skeleton className="h-[106px] rounded-xl" />
            <Skeleton className="h-[106px] rounded-xl" />
          </div>
        }
      >
        <Bookings />
      </Suspense>
    </BookingsTemplate>
  );
}
