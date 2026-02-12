import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// I'll stick to div grid or simple HTML table to avoid missing component error.

export default async function AdminDashboard() {
    const supabase = await createClient();

    // 1. Fetch Events
    const { data: events } = await supabase
        .from("events")
        .select("*")
        .order("start_datetime", { ascending: true });

    // 2. Fetch All Registrations with profiles and teams
    const { data: registrations } = await supabase
        .from("registrations")
        .select(`
      *,
      profile:profiles (*),
      team:teams (*)
    `);

    // 3. Group data
    const eventsWithRegs = events?.map(event => {
        const eventRegs = registrations?.filter(r => r.event_id === event.id) || [];
        return { ...event, registrations: eventRegs };
    }) || [];

    return (
        <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Admin Dashboard</h2>
                <Badge variant="outline" className="px-4 py-1 text-base">
                    Total Registrations: {registrations?.length || 0}
                </Badge>
            </div>

            <div className="grid gap-6">
                {eventsWithRegs.map((event) => (
                    <Card key={event.id} className="overflow-hidden bg-card text-card-foreground border-border">
                        <CardHeader className="bg-muted/50 border-b pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-xl">{event.name}</CardTitle>
                                    <CardDescription>
                                        {new Date(event.start_datetime).toLocaleDateString()} • {event.mode} • {event.registrations.length} Registrants
                                    </CardDescription>
                                </div>
                                {/* Download CSV button could go here eventually */}
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            {event.registrations.length === 0 ? (
                                <div className="p-8 text-center text-muted-foreground text-sm">
                                    No registrations yet.
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left">
                                        <thead className="bg-muted text-muted-foreground border-b font-medium">
                                            <tr>
                                                <th className="px-4 py-3 h-12 text-left align-middle font-medium text-muted-foreground">User</th>
                                                <th className="px-4 py-3 h-12 text-left align-middle font-medium text-muted-foreground">Contact</th>
                                                <th className="px-4 py-3 h-12 text-left align-middle font-medium text-muted-foreground">Type</th>
                                                <th className="px-4 py-3 h-12 text-left align-middle font-medium text-muted-foreground">Team</th>
                                                <th className="px-4 py-3 h-12 text-left align-middle font-medium text-muted-foreground">Date</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {event.registrations.map((reg: any) => (
                                                <tr key={reg.id} className="hover:bg-muted/50 transition-colors data-[state=selected]:bg-muted">
                                                    <td className="px-4 py-3 font-medium align-middle">
                                                        {reg.profile?.full_name || "Unknown"}
                                                        <div className="text-xs text-muted-foreground font-normal">
                                                            {reg.profile?.college_name}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 align-middle">
                                                        <div className="flex flex-col">
                                                            <span>{reg.profile?.phone || "-"}</span>
                                                            <span className="text-xs text-muted-foreground">{reg.profile?.email || "-"}</span>
                                                            {/* Note: profile usually doesn't store email in public table, might be missing unless synced. */}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 capitalize align-middle">
                                                        <Badge variant="secondary" className="text-[10px] px-1 py-0 h-5">
                                                            {reg.registration_type}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-4 py-3 align-middle">
                                                        {reg.team ? (
                                                            <div className="flex flex-col">
                                                                <span className="font-medium">{reg.team.team_name}</span>
                                                                <span className="text-xs font-mono text-muted-foreground">{reg.team.team_code}</span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-muted-foreground">-</span>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-muted-foreground whitespace-nowrap align-middle">
                                                        {new Date(reg.created_at).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
