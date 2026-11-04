import { formatCurrency, formatDuration } from "@/lib/formatters";

export function PriceBreakdown({ hourlyRate, hours, securityDeposit }: { hourlyRate: number; hours: number; securityDeposit: number }) {
  const subtotal = Math.round(hourlyRate * hours * 100) / 100;
  const total = Math.round((subtotal + securityDeposit) * 100) / 100;
  const rows: [string, string][] = [
    ["Hourly rate", `${formatCurrency(hourlyRate)} / hr`],
    ["Duration", hours > 0 ? formatDuration(hours) : "Not selected"],
    ["Rental subtotal", hours > 0 ? formatCurrency(subtotal) : "-"],
    ["Security deposit", formatCurrency(securityDeposit)],
  ];
  return (
    <div className="rounded-xl border bg-surface p-4">
      <dl className="space-y-2 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
        ))}
        <div className="flex justify-between gap-4 border-t pt-3 text-base"><dt className="font-semibold">Estimated total</dt><dd className="font-semibold">{hours > 0 ? formatCurrency(total) : "-"}</dd></div>
      </dl>
      <p className="mt-3 text-xs text-muted-foreground">An estimate for planning. StudioSpace does not collect payments. The deposit is listed separately so you know what the host expects.</p>
    </div>
  );
}
