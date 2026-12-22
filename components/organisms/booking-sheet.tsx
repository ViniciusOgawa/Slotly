"use client";

import { Check } from "lucide-react";
import { Suspense, useRef, useState, useTransition } from "react";
import { createBooking } from "@/app/actions/create-booking";
import { Button } from "@/components/atoms/button";
import { TimeChip } from "@/components/atoms/time-chip";
import { BookingSummary } from "@/components/molecules/booking-summary";
import { Calendar } from "@/components/molecules/calendar";
import { Modal, ModalClose } from "@/components/molecules/modal";
import { Sheet } from "@/components/molecules/sheet";
import { LoginModal } from "@/components/organisms/login-modal";
import { addDays, BOOKING_WINDOW_DAYS, weekdayOf } from "@/lib/schedule";
import { useUser } from "@/lib/user-context";
import { formatDay, formatPrice } from "@/lib/utils";

type BookingProps = {
  barbershop: { slug: string; name: string };
  service: { id: string; name: string; priceInCents: number };
  /** Hoje em São Paulo, no formato "AAAA-MM-DD". */
  today: string;
  /** Dias da semana em que a barbearia abre (0 = domingo). */
  openWeekdays: number[];
};

type Times =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; times: string[] };

const errorMessages = {
  login: "Sua sessão expirou. Entre na conta de novo para reservar.",
  unavailable: "Esse horário acabou de ser ocupado. Escolha outro.",
  invalid: "Não foi possível fazer essa reserva. Atualize a página.",
};

async function fetchTimes(slug: string, date: string): Promise<string[]> {
  const response = await fetch(
    `/api/barbearias/${encodeURIComponent(slug)}/horarios?data=${date}`,
  );
  if (!response.ok) throw new Error(`Erro ${response.status}`);
  const body: { times: string[] } = await response.json();
  return body.times;
}

function BookingForm({
  barbershop,
  service,
  today,
  openWeekdays,
  onBooked,
}: BookingProps & { onBooked: () => void }) {
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [times, setTimes] = useState<Times>({ status: "loading" });
  const [error, setError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();
  const lastRequest = useRef(0);

  async function selectDate(newDate: string) {
    const request = ++lastRequest.current;
    setDate(newDate);
    setTime(null);
    setError(null);
    setTimes({ status: "loading" });
    let result: Times;
    try {
      result = {
        status: "ready",
        times: await fetchTimes(barbershop.slug, newDate),
      };
    } catch {
      result = { status: "error" };
    }
    // Ignora respostas de um dia que já não é o escolhido.
    if (request === lastRequest.current) setTimes(result);
  }

  function confirm() {
    if (!date || !time) return;
    setError(null);
    startSaving(async () => {
      try {
        const result = await createBooking({
          serviceId: service.id,
          date,
          time,
        });
        if (result.ok) return onBooked();
        if (result.reason === "unavailable") await selectDate(date);
        setError(errorMessages[result.reason]);
      } catch {
        setError("Não foi possível salvar a reserva. Tente de novo.");
      }
    });
  }

  return (
    <>
      <div className="border-border border-b px-5 py-6">
        <Calendar
          selected={date}
          min={today}
          max={addDays(today, BOOKING_WINDOW_DAYS)}
          isDisabled={(day) => !openWeekdays.includes(weekdayOf(day))}
          onSelect={selectDate}
        />
      </div>

      {date && (
        <div
          className="border-border border-b py-6"
          aria-busy={times.status === "loading"}
        >
          {times.status === "loading" && (
            <p className="text-muted px-5 text-sm">Buscando horários…</p>
          )}
          {times.status === "error" && (
            <div className="flex items-center justify-between px-5 text-sm">
              <p role="alert">Não foi possível buscar os horários.</p>
              <Button variant="secondary" onClick={() => selectDate(date)}>
                Tentar de novo
              </Button>
            </div>
          )}
          {times.status === "ready" && times.times.length === 0 && (
            <p className="text-muted px-5 text-sm">
              Nenhum horário livre neste dia. Escolha outra data.
            </p>
          )}
          {times.status === "ready" && times.times.length > 0 && (
            <ul
              aria-label="Horários disponíveis"
              className="scrollbar-none flex gap-3 overflow-x-auto px-5 py-1"
            >
              {times.times.map((option) => (
                <li key={option}>
                  <TimeChip
                    time={option}
                    selected={option === time}
                    onSelect={() => setTime(option)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-6 p-5 lg:flex-none">
        {date && time && (
          <BookingSummary
            service={service.name}
            price={formatPrice(service.priceInCents)}
            date={formatDay(date)}
            time={time}
            barbershop={barbershop.name}
          />
        )}
        <div className="mt-auto">
          <Button
            className="w-full"
            disabled={!time || isSaving}
            onClick={confirm}
          >
            {isSaving ? "Confirmando…" : "Confirmar"}
          </Button>
          <p role="alert" className="text-danger mt-3 text-sm">
            {error}
          </p>
        </div>
      </div>
    </>
  );
}

function BookingAction(props: BookingProps) {
  const user = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const trigger = (
    <Button variant="secondary" aria-label={`Reservar ${props.service.name}`}>
      Reservar
    </Button>
  );
  if (!user) return <LoginModal trigger={trigger} />;

  return (
    <>
      <Sheet
        title="Fazer Reserva"
        trigger={trigger}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <BookingForm
          {...props}
          onBooked={() => {
            setIsOpen(false);
            setIsBooked(true);
          }}
        />
      </Sheet>
      <Modal
        title="Reserva Efetuada!"
        description="Sua reserva foi agendada com sucesso."
        icon={
          <span className="bg-primary text-background mx-auto mb-6 flex size-[72px] items-center justify-center rounded-full">
            <Check className="size-8" strokeWidth={4} aria-hidden />
          </span>
        }
        open={isBooked}
        onOpenChange={setIsBooked}
      >
        <ModalClose asChild>
          <Button variant="secondary" className="flex-1">
            Fechar
          </Button>
        </ModalClose>
      </Modal>
    </>
  );
}

/** Botão "Reservar": abre a reserva ou, sem login, a janela de login. */
export function BookingSheet(props: BookingProps) {
  return (
    <Suspense
      fallback={
        <Button variant="secondary" disabled>
          Reservar
        </Button>
      }
    >
      <BookingAction {...props} />
    </Suspense>
  );
}
