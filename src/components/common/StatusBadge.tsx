import { Badge } from "@/components/ui/badge";
import { STATUS_STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return <Badge className={cn(STATUS_STYLES[status] ?? "", "capitalize", className)}>{status}</Badge>;
}
