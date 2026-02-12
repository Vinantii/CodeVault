"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Users, Copy, Check } from "lucide-react";

type Member = {
    user: {
        full_name: string;
        email: string;
        college_name: string;
    };
};

type Props = {
    teamName: string;
    teamCode: string;
    members: Member[];
};

export default function TeamDetailsModal({ teamName, teamCode, members }: Props) {
    const [copied, setCopied] = useState(false);

    const copyCode = () => {
        navigator.clipboard.writeText(teamCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="w-full mt-2 border-white/10 hover:bg-white/5 text-gray-300">
                    <Users className="w-4 h-4 mr-2" />
                    View Team
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-950 border-white/10 text-white sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                        <Users className="w-5 h-5 text-indigo-400" />
                        {teamName}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Team Code Section */}
                    <div className="bg-zinc-900/50 p-4 rounded-lg border border-white/5 space-y-2">
                        <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Team Code</label>
                        <div className="flex items-center justify-between gap-4">
                            <code className="text-lg font-mono font-bold text-indigo-400 tracking-widest bg-black/50 px-3 py-1 rounded">
                                {teamCode}
                            </code>
                            <Button
                                size="icon"
                                variant="ghost"
                                onClick={copyCode}
                                className="h-8 w-8 hover:bg-white/10 text-gray-400 hover:text-white"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </Button>
                        </div>
                        <p className="text-xs text-gray-500">Share this code with your teammates (Max 4 members)</p>
                    </div>

                    {/* Members List */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Team Members</label>
                            <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
                                {members.length} Members
                            </span>
                        </div>

                        <div className="space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar">
                            {members.map((member, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-zinc-900/30 border border-white/5">
                                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-sm font-bold text-indigo-400 border border-indigo-500/30">
                                        {member.user.full_name.charAt(0)}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-sm font-medium text-gray-200 truncate">{member.user.full_name}</p>
                                        <p className="text-xs text-gray-500 truncate">{member.user.college_name}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
