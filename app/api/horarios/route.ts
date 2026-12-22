import { diasLivres } from "@/lib/agenda";
import { ocupados } from "@/lib/db";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ dias: diasLivres(new Date(), ocupados()) }, { headers: { "Cache-Control": "no-store" } });
}
