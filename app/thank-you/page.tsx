"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { trackLeadSubmission } from "@/lib/analytics";
import { parseStoredLead, type StoredLead } from "@/lib/submit-inquiry";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function readStoredLead(): StoredLead | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = sessionStorage.getItem("risonai_lead_temp");
    return stored ? parseStoredLead(JSON.parse(stored)) : null;
  } catch (err) {
    console.error("Failed to read from sessionStorage:", err);
    return null;
  }
}

export default function ThankYouPage() {
  const [leadData] = useState<StoredLead | null>(readStoredLead);
  const [progress, setProgress] = useState(100);
  const [redirectStarted, setRedirectStarted] = useState(false);
  const [redirectCancelled, setRedirectCancelled] = useState(false);
  const isMounted = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);

  // Remove immediately to prevent PII leakage and double triggers on page reload
  useEffect(() => {
    try {
      sessionStorage.removeItem("risonai_lead_temp");
    } catch (err) {
      console.error("Failed to clear sessionStorage:", err);
    }
  }, []);

  const { name, phone, message, type } = leadData ?? {
    name: "",
    phone: "",
    message: "",
    type: "proposal" as const,
  };
  const isConsultation = type === "consultation";

  // Formulate the WhatsApp URL
  const waPrefix = isConsultation ? "Hi Rison AI Tech, I've requested a 30-min strategy session!" : "Hi Rison AI Tech!";
  const waMessage = `${waPrefix}\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
  const whatsappUrl = `https://wa.me/919050486448?text=${encodeURIComponent(waMessage)}`;

  useEffect(() => {
    if (!isMounted || !leadData || redirectCancelled || redirectStarted) return;

    const handleRedirect = () => {
      if (redirectStarted || redirectCancelled) return;
      setRedirectStarted(true);
      window.location.href = whatsappUrl;
    };

    // Fire the tracking events (both GA4 generate_lead and Google Ads conversion)
    // Only auto-redirect if not explicitly cancelled and not a video consultation request
    if (!isConsultation) {
      trackLeadSubmission(name, phone, handleRedirect);

      // 1.5s visual progress loader countdown as a safety backup
      const duration = 1500;
      const intervalTime = 30; // ms
      const steps = duration / intervalTime;
      const stepSize = 100 / steps;

      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(timer);
            handleRedirect();
            return 0;
          }
          return prev - stepSize;
        });
      }, intervalTime);

      return () => {
        clearInterval(timer);
      };
    } else {
      // For consultations, record tracking without forced immediate redirection
      trackLeadSubmission(name, phone, () => {});
    }
  }, [isMounted, leadData, name, phone, whatsappUrl, redirectStarted, redirectCancelled, isConsultation]);

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090C18] text-white">
        <div className="text-center animate-pulse">
          <p className="text-slate-400 text-sm">Loading success details...</p>
        </div>
      </div>
    );
  }

  if (!leadData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#090C18] px-4 py-20 text-white">
        <div className="max-w-md text-center">
          <h1 className="font-display text-4xl font-extrabold tracking-tight">No recent enquiry found</h1>
          <p className="mt-4 text-slate-400">
            This confirmation appears after a successfully delivered contact request.
          </p>
          <Link className="btn-primary mt-8 inline-flex items-center gap-2" href="/contact">
            Contact Rison AI Tech <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#090C18] text-white px-4 py-20 relative overflow-hidden bg-grid">
      {/* Background glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(99, 91, 255, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(37, 99, 235, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 max-w-md w-full text-center">
        {/* Animated Checkmark */}
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-8 animate-bounce">
          <CheckCircle2 size={40} />
        </div>

        {/* Text Details */}
        <h1 className="font-display text-4xl font-extrabold tracking-tight mb-4 sm:text-5xl">
          {isConsultation ? (
            <>Session <span className="grad-text">Requested!</span></>
          ) : (
            <>Lead <span className="grad-text">Received!</span></>
          )}
        </h1>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          Thanks for reaching out, <span className="text-slate-200 font-semibold">{name || "there"}</span>. Your project brief is successfully logged.
        </p>

        {/* Redirect / Status Card */}
        <div className="bg-[#111629]/90 border border-slate-800 rounded-3xl p-6 mb-8 backdrop-blur-md shadow-2xl relative">
          <div className="flex items-center gap-3 justify-center mb-4">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">
              {isConsultation ? "Video Strategy Request Confirmed" : "Initiating Chat Setup"}
            </span>
          </div>

          <p className="text-sm text-slate-400 mb-6">
            {isConsultation
              ? "Our engineering team will review your requirements and coordinate your 30-minute Google Meet architecture session."
              : redirectCancelled
              ? "Auto-redirect paused. You can start a WhatsApp chat anytime below."
              : "We are opening WhatsApp to connect you directly with founder Yogesh."}
          </p>

          {!isConsultation && !redirectCancelled && (
            <>
              {/* Progress Bar Container */}
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-[#25D366] transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-500">
                <span>Connecting to WhatsApp...</span>
                <button
                  type="button"
                  onClick={() => setRedirectCancelled(true)}
                  className="text-indigo-400 hover:text-indigo-300 underline font-medium"
                >
                  Stay on page
                </button>
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <a
            href={whatsappUrl}
            className="group flex items-center justify-center gap-2.5 rounded-2xl w-full py-4 px-6 bg-[#25D366] hover:bg-[#20ba56] text-white font-bold text-base transition-all duration-300 hover:scale-[1.02] shadow-[0_8px_30px_rgba(37,211,102,0.2)]"
          >
            <MessageCircle size={20} className="fill-white" />
            {isConsultation ? "Connect on WhatsApp Now" : "Start Chat on WhatsApp Now"}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          
          <p className="text-xs text-slate-500">
            {isConsultation
              ? "Need an immediate answer? Click above to talk to us on WhatsApp."
              : "Not redirecting automatically? Click the button above."}
          </p>
        </div>
      </div>
    </div>
  );
}
