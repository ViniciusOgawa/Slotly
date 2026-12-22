type BookingSummaryProps = {
  service: string;
  price: string;
  date: string;
  time: string;
  barbershop: string;
};

export function BookingSummary({
  service,
  price,
  date,
  time,
  barbershop,
}: BookingSummaryProps) {
  const rows = [
    ["Data", date],
    ["Horário", time],
    ["Barbearia", barbershop],
  ];
  return (
    <div className="border-border bg-card rounded-xl border p-3">
      <p className="flex justify-between gap-4 font-bold">
        <span>{service}</span>
        <span className="shrink-0">{price}</span>
      </p>
      <dl className="mt-3 grid gap-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
