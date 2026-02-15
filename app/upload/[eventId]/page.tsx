"use client";

import { createClient } from "@/lib/supabase/client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useParams } from "next/navigation";

const Alert = ({ type, message }: { type: 'error' | 'success', message: string }) => (
  <div className={`p-4 rounded-md mb-4 text-sm ${
    type === 'error' ? 'bg-red-50 text-red-900 border border-red-200' : 'bg-green-50 text-green-900 border border-green-200'
  }`}>
    {type === 'error' ? '❌ ' : '✅ '} {message}
  </div>
);

const Spinner = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

// 1. Isolate the logic that uses useParams
function UploadContent() {
  const supabase = createClient();
  const router = useRouter();
  const params = useParams(); 
  const eventId = params?.eventId as string;

  const [status, setStatus] = useState<'idle' | 'checking' | 'uploading' | 'success' | 'error'>('checking');
  const [message, setMessage] = useState("");
  const [teamId, setTeamId] = useState<string | null>(null);

  useEffect(() => {
    async function checkQualification() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setStatus('error');
        setMessage("Please log in to upload.");
        return;
      }

      console.log("Checking for Event ID:", eventId);

      const { data: team, error } = await supabase
        .from('teams')
        .select('id, team_name, round2_qualified')
        .eq('leader_user_id', user.id)
        .eq('event_id', eventId) 
        .single();

      if (error || !team) {
        console.error("DB Error or No Team:", error);
        setStatus('error');
        setMessage("Access Denied: You are not the leader of a team for THIS specific event.");
        return;
      }

      if (team.round2_qualified !== true) {
        setStatus('error');
        setMessage(`Access Denied: Your team '${team.team_name}' is not qualified for Round 2 yet.`);
      } else {
        setTeamId(team.id);
        setStatus('idle');
      }
    }
    
    if(eventId) checkQualification();
  }, [eventId, supabase]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    if (!teamId) return;

    const file = e.target.files[0];
    setStatus('uploading');
    setMessage("");

    if (file.size > 10 * 1024 * 1024) {
      setStatus('error');
      setMessage("File too large. Max 10MB.");
      return;
    }

    try {
      const fileExt = file.name.split('.').pop();
      const secureFileName = `${teamId}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('presentations')
        .upload(secureFileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      await supabase.from('project_submissions').upsert({
         team_id: teamId,
         file_name: file.name,
         file_url: secureFileName,
         uploaded_at: new Date().toISOString()
      });

      setStatus('success');
      setMessage("Presentation uploaded successfully!");
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setMessage(err.message || "Upload failed");
    }
  };

  if (status === 'checking') return <div className="p-10 text-center">Verifying Event Eligibility...</div>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white border rounded-lg shadow-sm text-black">
      <h1 className="text-2xl font-bold mb-2">Submit Presentation</h1>
      <p className="text-xs text-gray-400 mb-6">Event ID: {eventId}</p>
      
      {status === 'error' && <Alert type="error" message={message} />}
      {status === 'success' && <Alert type="success" message={message} />}

      {(status === 'idle' || status === 'uploading' || status === 'error') && (
        <div className="space-y-4">
          <input
            type="file"
            accept=".pdf,.pptx"
            onChange={handleUpload}
            disabled={status === 'uploading'}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-black file:text-white"
          />
          {status === 'uploading' && <div className="flex items-center text-blue-600"><Spinner /> Uploading...</div>}
        </div>
      )}

      {status === 'success' && (
        <button onClick={() => router.push('/protected/dashboard')} className="mt-4 w-full bg-black text-white py-2 rounded">
          Back to Dashboard
        </button>
      )}
    </div>
  );
}

// 2. Wrap the content component in Suspense
export default function UploadPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-white"><Spinner /></div>}>
      <UploadContent />
    </Suspense>
  );
}