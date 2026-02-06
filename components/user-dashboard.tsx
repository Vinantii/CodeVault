import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar, MapPin, Users, Trophy } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import TeamDetailsModal from "./TeamDetailsModal";

export default async function UserDashboard({ user, profile }: { user: any; profile: any }) {
    const supabase = await createClient();

    // Fetch registrations with event details and team info
    const { data: registrations } = await supabase
        .from("registrations")
        .select(`
      *,
      event:events (*),
      team:teams (
        *,
        members:registrations (
          user:profiles (*)
        )
      )
    `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    return (
        <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* 1. Profile Summary Card */}
            <Card className="bg-zinc-900/50 border-white/10">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white uppercase">
                        {profile.full_name?.charAt(0) || "U"}
                    </div>
                    <div>
                        <CardTitle className="text-xl text-white">{profile.full_name}</CardTitle>
                        <CardDescription className="text-gray-400">
                            {profile.college_name} • {profile.department}
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>

            {/* 2. My Applications */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white tracking-tight">My Applications</h2>

                {(!registrations || registrations.length === 0) ? (
                    <div className="p-8 border border-dashed border-white/10 rounded-xl text-center space-y-4">
                        <p className="text-gray-500">You haven't registered for any events yet.</p>
                        <p className="text-sm text-gray-600">Explore the events below and start applying!</p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {registrations.map((reg: any) => (
                            <Card key={reg.id} className="bg-zinc-950 border-white/10 overflow-hidden hover:border-white/20 transition-all">
                                <CardHeader className="pb-3 border-b border-white/5 bg-white/5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-lg text-white mb-1">{reg.event.name}</CardTitle>
                                            <p className="text-xs text-gray-400 font-mono">
                                                {new Date(reg.event.start_datetime).toLocaleDateString(undefined, {
                                                    month: 'short', day: 'numeric', year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                        <Badge variant={reg.event.mode === 'offline' ? 'default' : 'secondary'} className="capitalize">
                                            {reg.event.mode}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-4 space-y-4">
                                    <div className="flex flex-col gap-2 text-sm text-gray-400">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-3.5 h-3.5 text-gray-500" />
                                            <span>{reg.event.venue_address || "TBD"}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Users className="w-3.5 h-3.5 text-gray-500" />
                                            <span>
                                                {reg.registration_type === 'team' ? (
                                                    <span className="flex items-center gap-1">
                                                        Team: <span className="text-white font-medium">{reg.team?.team_name || "N/A"}</span>
                                                    </span>
                                                ) : (
                                                    "Individual Participation"
                                                )}
                                            </span>
                                        </div>

                                        {reg.team?.team_code && (
                                            <div className="mt-2 p-2 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-center">
                                                <p className="text-[10px] uppercase text-indigo-400 font-bold">Team Code</p>
                                                <p className="text-sm font-mono font-bold text-indigo-300 tracking-wider">
                                                    {reg.team.team_code}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {reg.registration_type === 'team' && reg.team && (
                                        <TeamDetailsModal
                                            teamName={reg.team.team_name}
                                            teamCode={reg.team.team_code}
                                            members={reg.team.members}
                                        />
                                    )}

                                    <Button asChild size="sm" variant="outline" className="w-full mt-2 border-white/10 hover:bg-white/5 text-gray-300">
                                        <Link href={`/events/${reg.event.id}`}>View Details</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
