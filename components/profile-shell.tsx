"use client";

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  Code2,
  Compass,
  ExternalLink,
  FolderGit2,
  GitCompareArrows,
  GitFork,
  Home,
  Image as ImageIcon,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Plus,
  Rocket,
  Share2,
  Snowflake,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Upload,
  User as UserIcon,
  X,
} from "lucide-react";
import type { SavedScanSummary } from "@/lib/scan-persistence";
import { LogoMark } from "@/components/logo-mark";
// import { FifaProfileCard } from "@/components/fifa-profile-card";
import { SkillRadar } from "@/components/skill-radar";
import { TechStackIcon } from "@/components/tech-stack-icon";
import type { SkillRadarAxis } from "@/lib/skill-radar";

export interface ProfileShellData {
  name: string;
  username: string;
  avatarUrl?: string;
  coverUrl?: string;
  profileUrl: string;
  bio?: string;
  memberSince?: string;
  githubJoinedAt?: string;
  totalCommits: number;
  totalPRs: number;
  totalDeployments: number;
  totalRepos: number;
  totalStars: number;
  totalForks: number;
  languageCount: number;
  ovr: number;
  scanCount: number;
  averageScore: number;
  topLanguages: string[];
  streakCount: number;
  bestStreak: number;
  points: number;
  committedToday: boolean;
  weekActivity: boolean[];
  heatmap: Array<{ date: string; level: number }>;
  recentScans: SavedScanSummary[];
  skillRadar: SkillRadarAxis[];
  loadError: boolean;
}

const HEATMAP_COLORS = [
  "bg-[#161B22]",
  "bg-[#0F5132]",
  "bg-[#198754]",
  "bg-[#22C55E]",
  "bg-[#4ADE80]",
] as const;

type ProfileTab = "overview" | "scans" | "stack";

function StreakGlyph({
  streakCount,
  size = 18,
}: {
  streakCount: number;
  size?: number;
}) {
  if (streakCount > 0) {
    return (
      <img
        src="/assets/fire.gif"
        alt="Active streak"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="relative inline-block shrink-0 object-contain"
      />
    );
  }
  return (
    <span className="relative inline-flex items-center justify-center">
      <span
        aria-hidden="true"
        className="streak-frost-aura pointer-events-none absolute -inset-1 rounded-full bg-[#38BDF8]/25 blur-sm"
      />
      <Snowflake size={size} className="streak-frost relative text-[#7DD3FC]" />
    </span>
  );
}

function ovrTier(ovr: number): { label: string; badgeClass: string; textClass: string } {
  if (ovr >= 85) {
    return {
      label: "ELITE",
      badgeClass:
        "bg-[#FFC83D] text-[#1E1608] -rotate-3 shadow-[0_3px_0_0_#B47B09]",
      textClass: "text-[#FACC15]",
    };
  }
  if (ovr >= 70) {
    return {
      label: "PRO",
      badgeClass: "border-[#2DD4BF]/40 bg-[#2DD4BF]/15 text-[#2DD4BF]",
      textClass: "text-[#2DD4BF]",
    };
  }
  if (ovr >= 50) {
    return {
      label: "RISING",
      badgeClass: "border-[#D9E021]/40 bg-[#D9E021]/15 text-[#D9E021]",
      textClass: "text-[#D9E021]",
    };
  }
  return {
    label: "BUILDER",
    badgeClass: "border-[#9CB0C4]/30 bg-black text-[#9CB0C4]",
    textClass: "text-[#F4F7F5]",
  };
}

function Avatar({
  username,
  avatarUrl,
  size = 36,
  rounded = "full",
  className = "",
}: {
  username: string;
  avatarUrl?: string;
  size?: number;
  rounded?: "full" | "squircle";
  className?: string;
}) {
  const initial = (username || "D").charAt(0).toUpperCase();
  const radiusClass = rounded === "squircle" ? "rounded-3xl" : "rounded-full";
  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={username}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        style={{ width: size, height: size }}
        className={`shrink-0 ${radiusClass} object-cover ${className}`}
      />
    );
  }
  return (
    <span
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center ${radiusClass} bg-[#1FD073] text-xl font-bold text-[#052E16] ${className}`}
    >
      {initial}
    </span>
  );
}

function scoreColor(score: number): string {
  if (score >= 80) return "text-[#1FD073] border-[#1FD073]/40 bg-[#1FD073]/15";
  if (score >= 50) return "text-[#FFB020] border-[#FFB020]/40 bg-[#FFB020]/15";
  return "text-[#FF5C7A] border-[#FF5C7A]/40 bg-[#FF5C7A]/15";
}

function ScanShowcaseCard({ scan }: { scan: SavedScanSummary }) {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(scan.createdAt));

  return (
    <Link
      href={`/workspace/${scan.id}`}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white/[0.03] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.06]"
    >
      {/* Visual Preview Header */}
      <div className="relative flex h-32 flex-col justify-between overflow-hidden bg-transparent p-4">
        <div
          className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
          style={{
            background:
              scan.score >= 80
                ? "radial-gradient(circle, #1FD073, transparent 70%)"
                : scan.score >= 50
                  ? "radial-gradient(circle, #FFB020, transparent 70%)"
                  : "radial-gradient(circle, #FF5C7A, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[11px] font-semibold text-[#9CB0C4]">
            {scan.repoOwner}
          </span>
          <span
            className={`rounded-lg border px-2 py-0.5 font-mono text-xs font-extrabold tabular-nums ${scoreColor(scan.score)}`}
          >
            {scan.score}/100
          </span>
        </div>
        <p className="relative z-10 line-clamp-2 text-xs leading-relaxed text-[#9CB0C4]">
          {scan.summary || "Repository health & architecture analysis."}
        </p>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#F4F7F5] transition-colors group-hover:text-[#2DD4BF]">
            {scan.repoName}
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#7B8FA3]">
            <Calendar size={11} />
            {formattedDate}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#1FD073]">
          Open
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function ProfileShell({ data }: { data: ProfileShellData }) {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  const [hoveredHeatmapDay, setHoveredHeatmapDay] = useState<{
    date: string;
    level: number;
  } | null>(null);
  const [copiedProfileLink, setCopiedProfileLink] = useState(false);
  const [displayName, setDisplayName] = useState(data.name);

  function handleCopyProfileLink() {
    const url = `${window.location.origin}/u/${encodeURIComponent(data.username)}`;
    void navigator.clipboard?.writeText(url);
    setCopiedProfileLink(true);
    setTimeout(() => setCopiedProfileLink(false), 2000);
  }

  const [bio, setBio] = useState(data.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(data.avatarUrl ?? "");
  const [coverUrl, setCoverUrl] = useState(data.coverUrl ?? "");
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(data.name);
  const [draftBio, setDraftBio] = useState(data.bio ?? "");
  const [draftAvatarUrl, setDraftAvatarUrl] = useState(data.avatarUrl ?? "");
  const [draftCoverUrl, setDraftCoverUrl] = useState(data.coverUrl ?? "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const avatarFileInputRef = useRef<HTMLInputElement | null>(null);
  const coverFileInputRef = useRef<HTMLInputElement | null>(null);

  function openEditModal() {
    setDraftName(displayName);
    setDraftBio(bio);
    setDraftAvatarUrl(avatarUrl);
    setDraftCoverUrl(coverUrl);
    setProfileError(null);
    setEditModalOpen(true);
  }

  function handleImageFileSelect(
    event: ChangeEvent<HTMLInputElement>,
    onLoaded: (dataUrl: string) => void
  ) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      setProfileError("Please choose a PNG, JPG, WebP, or GIF image.");
      return;
    }
    if (file.size > 1_800_000) {
      setProfileError("Image must be under 1.8 MB.");
      return;
    }
    setProfileError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onLoaded(reader.result);
      }
    };
    reader.onerror = () => setProfileError("Could not read selected image.");
    reader.readAsDataURL(file);
  }

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = draftName.trim();
    if (!trimmedName) {
      setProfileError("Display name cannot be empty.");
      return;
    }
    setSavingProfile(true);
    setProfileError(null);
    try {
      const response = await fetch("/api/v1/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          bio: draftBio.trim(),
          avatarUrl: draftAvatarUrl.trim(),
          coverUrl: draftCoverUrl.trim(),
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        name?: string;
        bio?: string;
        avatarUrl?: string;
        coverUrl?: string;
        error?: string;
      };
      if (!response.ok) {
        setProfileError(payload.error ?? "Failed to update profile.");
        return;
      }
      setDisplayName(payload.name ?? trimmedName);
      setBio(payload.bio ?? draftBio.trim());
      setAvatarUrl(payload.avatarUrl ?? draftAvatarUrl.trim());
      setCoverUrl(payload.coverUrl ?? draftCoverUrl.trim());
      setEditModalOpen(false);
      router.refresh();
    } catch {
      setProfileError("Failed to update profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  const heatmapWeeks = useMemo(() => {
    const source = data.heatmap;
    if (!source || source.length === 0) return [];
    const firstDate = new Date(`${source[0].date}T00:00:00Z`);
    const startPad = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();
    const padded: Array<{ date: string; level: number } | null> = [
      ...Array.from({ length: startPad }, () => null),
      ...source,
    ];
    const weeks: Array<Array<{ date: string; level: number } | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      weeks.push(slice);
    }
    return weeks;
  }, [data.heatmap]);

  const tier = ovrTier(data.ovr);

  return (
    <div
      className="min-h-screen bg-black text-[#F4F7F5]"
      style={{ fontFamily: "var(--font-body), sans-serif" }}
    >
      <style>{`
        @keyframes profileEnter {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .profile-enter {
          animation: profileEnter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes streakFlame {
          0%, 100% {
            transform: scale(1) rotate(-2deg);
            filter: drop-shadow(0 0 6px rgba(255, 136, 0, 0.75));
          }
          50% {
            transform: scale(1.13) rotate(3deg);
            filter: drop-shadow(0 0 12px rgba(255, 176, 32, 0.95));
          }
        }
        @keyframes streakAura {
          0%, 100% {
            opacity: 0.55;
            transform: scale(0.92);
          }
          50% {
            opacity: 1;
            transform: scale(1.22);
          }
        }
        @keyframes streakFrost {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            filter: drop-shadow(0 0 5px rgba(125, 211, 252, 0.6));
          }
          50% {
            transform: scale(1.06) rotate(8deg);
            filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.85));
          }
        }
        .streak-flame {
          animation: streakFlame 1.5s ease-in-out infinite;
        }
        .streak-flame-aura {
          animation: streakAura 1.5s ease-in-out infinite;
        }
        .streak-frost {
          animation: streakFrost 3.2s ease-in-out infinite;
        }
        .streak-frost-aura {
          animation: streakAura 3.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .profile-enter,
          .streak-flame,
          .streak-flame-aura,
          .streak-frost,
          .streak-frost-aura {
            animation: none !important;
          }
        }
      `}</style>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#1E2936] bg-black/90 px-4 backdrop-blur-md lg:hidden">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <LogoMark size={28} />
          <span
            className="text-lg font-bold tracking-tight"
            style={{ fontFamily: "var(--font-display), sans-serif" }}
          >
            Neptune
          </span>
        </Link>
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${
              data.streakCount > 0
                ? "border-[#FFB020]/40 bg-[#FFB020]/10 text-[#FFB020]"
                : "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]"
            }`}
          >
            <StreakGlyph streakCount={data.streakCount} size={16} />
            {data.streakCount > 0 ? `${data.streakCount}d` : "Frozen"}
          </span>
          <Avatar username={data.username} avatarUrl={avatarUrl || undefined} size={30} />
        </div>
      </header>

      <div className="flex w-full min-w-0 gap-6 pb-24 pt-4 lg:py-6">
        {/* Left Sidebar (Desktop) */}
        <aside
          className={`hidden shrink-0 flex-col justify-between self-start lg:sticky lg:top-6 lg:flex ${
            collapsed ? "w-[78px]" : "w-[248px]"
          } h-[calc(100vh-3rem)] rounded-2xl bg-black p-3.5 transition-[width] duration-200`}
        >
          <div>
            <div
              className={`mb-6 flex items-center ${
                collapsed ? "flex-col gap-3" : "justify-between px-1.5"
              }`}
            >
              <Link href="/dashboard" className="flex items-center gap-2.5">
                <LogoMark size={30} />
                {!collapsed && (
                  <span
                    className="text-lg font-bold tracking-tight text-[#F4F7F5]"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    Neptune
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => setCollapsed((prev) => !prev)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="flex size-8 items-center justify-center rounded-lg text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5]"
              >
                {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
              </button>
            </div>

            <nav aria-label="Main navigation" className="space-y-1">
              <Link
                href="/dashboard"
                className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <Home size={18} />
                {!collapsed && <span>Home</span>}
              </Link>

              <Link
                href="/scan"
                className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <Compass size={18} />
                {!collapsed && <span>Scan</span>}
              </Link>

              <Link
                href="/compare"
                className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <GitCompareArrows size={18} />
                {!collapsed && <span>Compare</span>}
              </Link>

              <Link
                href="/leaderboard"
                className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <Trophy size={18} />
                {!collapsed && <span>Leaderboard</span>}
              </Link>

              <Link
                href="/notifications"
                className={`flex w-full items-center rounded-xl py-2.5 text-sm font-semibold text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#F4F7F5] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <Bell size={18} />
                {!collapsed && <span>Notifications</span>}
              </Link>

              <Link
                href="/profile"
                className={`flex w-full items-center rounded-xl bg-[#1FD073]/15 py-2.5 text-sm font-semibold text-[#1FD073] ${
                  collapsed ? "justify-center px-0" : "gap-3 px-3"
                }`}
              >
                <UserIcon size={18} />
                {!collapsed && <span>Profile</span>}
              </Link>
            </nav>

            <Link
              href="/scan"
              className={`mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#1FD073] py-3 text-sm font-bold text-[#052E16] shadow-[0_4px_0_0_#118B4B] transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
                collapsed ? "px-0" : "px-4"
              }`}
            >
              <Plus size={17} strokeWidth={2.6} />
              {!collapsed && <span>Scan a repo</span>}
            </Link>
          </div>

          <div className="border-t border-[#1E2936] pt-3">
            <div
              className={`flex items-center ${
                collapsed ? "flex-col gap-2" : "justify-between gap-2"
              }`}
            >
              <Link href="/profile" className="flex min-w-0 items-center gap-2.5">
                <Avatar username={data.username} avatarUrl={avatarUrl || undefined} size={34} />
                {!collapsed && (
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#F4F7F5]">@{data.username}</p>
                    <p
                      className={`flex items-center gap-1.5 text-xs ${
                        data.streakCount > 0 ? "text-[#FFB020]" : "text-[#7DD3FC]"
                      }`}
                    >
                      <StreakGlyph streakCount={data.streakCount} size={15} />
                      {data.streakCount > 0 ? `${data.streakCount}d streak` : "Frozen"} · {data.points} pts
                    </p>
                  </div>
                )}
              </Link>
              <button
                type="button"
                onClick={() => void signOut({ callbackUrl: "/" })}
                title="Sign out"
                aria-label="Sign out"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-[#9CB0C4] transition-colors hover:bg-[#1B2430] hover:text-[#FF5C7A]"
              >
                <LogOut size={15} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Profile Workspace */}
        <main className="min-w-0 flex-1 space-y-6 px-4 lg:px-0 lg:pr-6">
          {data.loadError && (
            <div
              role="alert"
              className="rounded-2xl border border-[#FF5C7A]/40 bg-[#FF5C7A]/10 p-4 text-sm text-[#FF5C7A]"
            >
              Could not load full profile stats right now. Showing session details.
            </div>
          )}

          {/* Editorial Hero: Atmospheric Aurora Banner + Overlapping Squircle Avatar */}
          <section className="relative">
            {/* Cover Banner */}
            <div className="group relative h-60 w-full overflow-hidden rounded-2xl bg-black sm:h-[272px]">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt="Profile cover"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <>
                  <div
                    className="pointer-events-none absolute -left-16 -top-12 h-56 w-80 rounded-full opacity-35 blur-3xl"
                    style={{ background: "radial-gradient(circle, #2DD4BF 0%, transparent 70%)" }}
                  />
                  <div
                    className="pointer-events-none absolute left-1/3 -top-16 h-60 w-96 rounded-full opacity-25 blur-3xl"
                    style={{ background: "radial-gradient(circle, #1FD073 0%, transparent 70%)" }}
                  />
                  <div
                    className="pointer-events-none absolute -right-12 -top-10 h-52 w-72 rounded-full opacity-25 blur-3xl"
                    style={{ background: "radial-gradient(circle, #38BDF8 0%, transparent 70%)" }}
                  />
                </>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black via-black/40 to-transparent" />

              {/* Edit Profile & Share Buttons (Top Left of Cover, Liquid Glass) */}
              <div className="absolute left-5 top-5 z-20 flex flex-col items-start gap-2">
                <button
                  type="button"
                  onClick={openEditModal}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.11] px-3.5 py-1.5 text-xs font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.18] active:translate-y-0"
                >
                  <Pencil size={12} />
                  Edit Profile
                </button>
                <button
                  type="button"
                  onClick={handleCopyProfileLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.11] px-3.5 py-1.5 text-xs font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.18] active:translate-y-0"
                >
                  {copiedProfileLink ? (
                    <>
                      <Check size={12} className="text-[#4ADE80]" />
                      <span className="text-[#4ADE80]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={12} />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>

              {/* Overlaid Identity Meta & Bio on Cover (top-right, inset from corner, transparent bg) */}
              <div className="absolute right-6 top-6 z-20 max-w-md bg-transparent text-right drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] sm:right-10 sm:top-7">
                <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs text-[#C7D3DF]">
                  <a
                    href={data.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1FD073] hover:underline"
                  >
                    @{data.username}
                    <ExternalLink size={11} />
                  </a>
                  {data.githubJoinedAt && (
                    <span>
                      GitHub since{" "}
                      {new Intl.DateTimeFormat("en-US", {
                        dateStyle: "medium",
                      }).format(new Date(data.githubJoinedAt))}
                    </span>
                  )}
                  {data.memberSince && (
                    <span>
                      Neptune since{" "}
                      {new Intl.DateTimeFormat("en-US", {
                        dateStyle: "medium",
                      }).format(new Date(data.memberSince))}
                    </span>
                  )}
                </div>

                {bio && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0] sm:text-sm">
                    {bio}
                  </p>
                )}
              </div>
            </div>

            {/* Centered Circular Avatar + Header */}
            <div className="relative z-30 px-2 sm:px-5">
              <div className="relative z-30 -mt-28 mb-4 flex justify-center sm:-mt-[120px]">
                <div className="group/pfp relative inline-flex justify-center">
                  <Avatar
                    username={data.username}
                    avatarUrl={avatarUrl || undefined}
                    size={108}
                    rounded="full"
                    className="cursor-zoom-in bg-black ring-4 ring-black shadow-2xl transition-transform duration-200 ease-out group-hover/pfp:scale-95"
                  />
                  {avatarUrl && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-0 z-50 size-[432px] max-w-[85vw] max-h-[85vw] -translate-x-1/2 origin-top scale-[0.26] overflow-hidden rounded-2xl bg-black opacity-0 shadow-[0_28px_70px_rgba(0,0,0,0.92)] ring-1 ring-white/15 transition-[transform,opacity] delay-0 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pfp:scale-100 group-hover/pfp:opacity-100 group-hover/pfp:delay-200"
                    >
                      <img
                        src={avatarUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Centered Identity + Seal Badges + Horizontal Stats */}
              <div className="flex flex-col items-center gap-5 text-center">
                <div className="flex w-full max-w-2xl flex-col items-center">
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <h1
                      className="text-2xl font-bold tracking-tight text-[#F4F7F5] sm:text-3xl"
                      style={{ fontFamily: "var(--font-display), sans-serif" }}
                    >
                      {displayName}
                    </h1>
                    <span
                      className={`inline-flex items-center rounded-xl px-2.5 py-0.5 font-mono text-[11px] font-black tracking-wider ${tier.badgeClass}`}
                    >
                      {tier.label}
                    </span>
                    <span
                      title="Verified"
                      className="inline-flex size-5 items-center justify-center rounded-full bg-[#3898FF] text-white"
                    >
                      <Check size={12} strokeWidth={3.2} />
                    </span>
                  </div>

                  {/* Action Pills */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/scan"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1FD073] px-5 py-2 text-base font-extrabold text-[#052E16] shadow-[0_3px_0_0_#118B4B] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {/* Apple SF-Symbols style viewfinder scan icon */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-[19px]"
                        aria-hidden="true"
                      >
                        <path d="M4 8V6a2 2 0 0 1 2-2h2" />
                        <path d="M16 4h2a2 2 0 0 1 2 2v2" />
                        <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
                        <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
                        <path d="M7 12h10" />
                      </svg>
                      <span>Scan</span>
                    </Link>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1FD073] px-5 py-2 text-base font-extrabold text-[#052E16] shadow-[0_3px_0_0_#118B4B] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {/* Apple SF-Symbols style square.and.pencil compose icon */}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.3}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-[19px]"
                        aria-hidden="true"
                      >
                        <path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" />
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" />
                      </svg>
                      <span>Post</span>
                    </Link>
                  </div>
                </div>

                {/* Seal Badges + Horizontal Stat Strip */}
                <div className="flex flex-wrap items-center justify-center gap-6 border-t border-[#1E2936] pt-4 sm:gap-8">
                  <div className="flex items-center gap-3.5">
                    {/* OVR Achievement Medallion */}
                    <button
                      type="button"
                      onClick={() => setActiveTab("overview")}
                      title={`OVR Rating: ${data.ovr}/100`}
                      className="group/badge relative size-12 cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
                    >
                      <svg viewBox="0 0 64 64" className="size-12 drop-shadow-[0_4px_10px_rgba(250,204,21,0.28)]" aria-hidden="true">
                        <defs>
                          <radialGradient id="ovrMedalBg" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#FEF9C3" />
                            <stop offset="55%" stopColor="#FACC15" />
                            <stop offset="100%" stopColor="#D97706" />
                          </radialGradient>
                        </defs>
                        <circle cx="32" cy="32" r="29" fill="url(#ovrMedalBg)" stroke="#92400E" strokeWidth="2.5" />
                        <circle cx="32" cy="32" r="26" fill="none" stroke="#FFFBEB" strokeOpacity="0.65" strokeWidth="1.2" />
                        {/* Smiling Star Mascot */}
                        <path
                          d="M32 14 L37.2 24.6 L48.8 26.3 L40.4 34.5 L42.4 46.1 L32 40.6 L21.6 46.1 L23.6 34.5 L15.2 26.3 L26.8 24.6 Z"
                          fill="#FFFBEB"
                          stroke="#92400E"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <circle cx="28.5" cy="30.5" r="1.6" fill="#451A03" />
                        <circle cx="35.5" cy="30.5" r="1.6" fill="#451A03" />
                        <path d="M29.5 34.5 Q32 37 34.5 34.5" fill="none" stroke="#451A03" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                      <span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#FDE68A] px-1.5 py-0.5 font-mono text-[10px] font-black leading-none text-[#451A03] shadow ring-2 ring-black">
                        {data.ovr}
                      </span>
                    </button>

                    {/* MAX Streak Achievement Medallion */}
                    <button
                      type="button"
                      onClick={() => setActiveTab("stack")}
                      title={`Best Streak: ${data.bestStreak} days`}
                      className="group/badge relative size-12 cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
                    >
                      <svg viewBox="0 0 64 64" className="size-12 drop-shadow-[0_4px_10px_rgba(45,212,191,0.28)]" aria-hidden="true">
                        <defs>
                          <radialGradient id="maxMedalBg" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#CCFBF1" />
                            <stop offset="55%" stopColor="#2DD4BF" />
                            <stop offset="100%" stopColor="#0F766E" />
                          </radialGradient>
                        </defs>
                        <circle cx="32" cy="32" r="29" fill="url(#maxMedalBg)" stroke="#115E59" strokeWidth="2.5" />
                        <circle cx="32" cy="32" r="26" fill="none" stroke="#F0FDFA" strokeOpacity="0.65" strokeWidth="1.2" />
                        {/* Smiling Flame/Streak Mascot */}
                        <path
                          d="M34 13 C35 20, 44 23, 44 33 C44 41, 38.5 47, 32 47 C25.5 47, 20 41, 20 33 C20 26, 25 22, 27 18 C28 21, 30 22, 31 20 C32 17, 32.5 14.5, 34 13 Z"
                          fill="#F0FDFA"
                          stroke="#115E59"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <circle cx="28.5" cy="34" r="1.6" fill="#134E4A" />
                        <circle cx="35.5" cy="34" r="1.6" fill="#134E4A" />
                        <path d="M29.5 38 Q32 40.5 34.5 38" fill="none" stroke="#134E4A" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                      <span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#99F6E4] px-1.5 py-0.5 font-mono text-[10px] font-black leading-none text-[#134E4A] shadow ring-2 ring-black">
                        {data.bestStreak}d
                      </span>
                    </button>

                    {/* SHIP Deployments Achievement Medallion */}
                    <button
                      type="button"
                      onClick={() => setActiveTab("scans")}
                      title={`Deployments: ${data.totalDeployments}`}
                      className="group/badge relative size-12 cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:scale-105"
                    >
                      <svg viewBox="0 0 64 64" className="size-12 drop-shadow-[0_4px_10px_rgba(251,146,60,0.28)]" aria-hidden="true">
                        <defs>
                          <radialGradient id="shipMedalBg" cx="35%" cy="30%" r="75%">
                            <stop offset="0%" stopColor="#FED7AA" />
                            <stop offset="55%" stopColor="#FB923C" />
                            <stop offset="100%" stopColor="#DB2777" />
                          </radialGradient>
                        </defs>
                        <circle cx="32" cy="32" r="29" fill="url(#shipMedalBg)" stroke="#9A3412" strokeWidth="2.5" />
                        <circle cx="32" cy="32" r="26" fill="none" stroke="#FFF7ED" strokeOpacity="0.65" strokeWidth="1.2" />
                        {/* Cute Rocket Ship */}
                        <path
                          d="M32 13 C38 19, 40 27, 39 36 L35 40 L29 40 L25 36 C24 27, 26 19, 32 13 Z"
                          fill="#FFF7ED"
                          stroke="#9A3412"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path d="M25 32 L19 37 L25 38 Z M39 32 L45 37 L39 38 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.6" strokeLinejoin="round" />
                        <circle cx="32" cy="26" r="3.5" fill="#38BDF8" stroke="#9A3412" strokeWidth="1.6" />
                        <path d="M29 41 L32 49 L35 41 Z" fill="#FACC15" />
                      </svg>
                      <span className="absolute -bottom-1 -right-1.5 rounded-full bg-[#FED7AA] px-1.5 py-0.5 font-mono text-[10px] font-black leading-none text-[#7C2D12] shadow ring-2 ring-black">
                        x{data.totalDeployments}
                      </span>
                    </button>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7B8FA3]">
                      Commits
                    </p>
                    <p className="mt-0.5 text-2xl font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalCommits.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7B8FA3]">
                      Pull Requests
                    </p>
                    <p className="mt-0.5 text-2xl font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalPRs.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7B8FA3]">
                      Repositories
                    </p>
                    <p className="mt-0.5 text-2xl font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalRepos.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Floating Neptune Shield Card (kept commented for future use)
          <div className="mb-6 flex justify-center md:pointer-events-auto md:absolute md:-top-6 md:right-5 md:z-20 md:mb-0">
            <FifaProfileCard
              name={displayName}
              username={data.username}
              avatarUrl={data.avatarUrl}
              ovr={data.ovr}
              bestStreak={data.bestStreak}
              topLanguage={data.topLanguages[0]}
              axes={data.skillRadar}
            />
          </div>
          */}

          {/* Underline Tab Bar */}
          <div className="flex items-center gap-6 border-b border-[#1E2936] px-2 sm:px-5">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`relative cursor-pointer pb-3 text-sm font-bold transition-colors ${
                activeTab === "overview"
                  ? "text-[#F4F7F5]"
                  : "text-[#7B8FA3] hover:text-[#C7D3DF]"
              }`}
            >
              Overview
              {activeTab === "overview" && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#2DD4BF]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("scans")}
              className={`relative cursor-pointer pb-3 text-sm font-bold transition-colors ${
                activeTab === "scans"
                  ? "text-[#F4F7F5]"
                  : "text-[#7B8FA3] hover:text-[#C7D3DF]"
              }`}
            >
              Scans
              <sup className="ml-1 font-mono text-[10px] font-bold text-[#2DD4BF]">
                {data.scanCount}
              </sup>
              {activeTab === "scans" && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#2DD4BF]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("stack")}
              className={`relative cursor-pointer pb-3 text-sm font-bold transition-colors ${
                activeTab === "stack"
                  ? "text-[#F4F7F5]"
                  : "text-[#7B8FA3] hover:text-[#C7D3DF]"
              }`}
            >
              Stack &amp; Streak
              <sup className="ml-1 font-mono text-[10px] font-bold text-[#1FD073]">
                {data.languageCount}
              </sup>
              {activeTab === "stack" && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#2DD4BF]" />
              )}
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div key="overview" className="profile-enter space-y-6">
              {/* 2-Column Feature Row: Magnetic Radar + Snapshot/Streak */}
              <div className="grid gap-5 xl:grid-cols-12">
                <div className="xl:col-span-6">
                  <SkillRadar axes={data.skillRadar} scanCount={data.scanCount} />
                </div>

                <div className="flex flex-col gap-5 xl:col-span-6">
                  {/* GitHub Commit Streak */}
                  <section className="rounded-2xl bg-black p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#9CB0C4]">
                          GitHub Commit Streak
                        </p>
                        <p
                          className={`mt-1 flex items-center gap-2 text-2xl font-bold ${
                            data.streakCount > 0 ? "text-[#F4F7F5]" : "text-[#BAE6FD]"
                          }`}
                          style={{ fontFamily: "var(--font-display), sans-serif" }}
                        >
                          <StreakGlyph streakCount={data.streakCount} size={36} />
                          <span>
                            {data.streakCount} {data.streakCount === 1 ? "day" : "days"}
                            {data.streakCount === 0 && (
                              <span className="ml-1.5 text-xs font-semibold uppercase tracking-wider text-[#7DD3FC]">
                                · Frozen
                              </span>
                            )}
                          </span>
                        </p>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                          data.committedToday
                            ? "border-[#1FD073]/40 bg-[#1FD073]/15 text-[#1FD073]"
                            : "border-[#243242] bg-black text-[#9CB0C4]"
                        }`}
                      >
                        {data.committedToday ? "Committed today" : "No commits today"}
                      </span>
                    </div>

                    {heatmapWeeks.length > 0 ? (
                      <div className="mt-4 space-y-2">
                        <div
                          className="py-2"
                          onMouseLeave={() => setHoveredHeatmapDay(null)}
                        >
                          <div
                            className="grid w-full gap-[3px] sm:gap-[4px]"
                            style={{
                              gridTemplateColumns: `repeat(${heatmapWeeks.length}, minmax(0, 1fr))`,
                            }}
                          >
                            {heatmapWeeks.map((week, wIdx) => (
                              <div key={wIdx} className="grid grid-rows-7 gap-[3px] sm:gap-[4px]">
                                {week.map((day, dIdx) =>
                                  day ? (
                                    <span
                                      key={day.date}
                                      onMouseEnter={() => setHoveredHeatmapDay(day)}
                                      title={`${day.date} · ${
                                        day.level === 0
                                          ? "No contributions"
                                          : `Level ${day.level} activity`
                                      }`}
                                      className={`relative aspect-square w-full cursor-pointer rounded-[3px] transition-all duration-150 ease-out hover:z-20 hover:scale-[1.45] hover:rounded-[4px] ${
                                        day.level > 0
                                          ? "hover:shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                                          : "hover:bg-[#26303D]"
                                      } ${HEATMAP_COLORS[Math.max(0, Math.min(4, day.level))]}`}
                                    />
                                  ) : (
                                    <span
                                      key={`empty-${wIdx}-${dIdx}`}
                                      className="aspect-square w-full"
                                    />
                                  )
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[#7B8FA3]">
                          <span className="font-mono transition-colors duration-150">
                            {hoveredHeatmapDay ? (
                              <span className="text-[#E2E8F0]">
                                {hoveredHeatmapDay.date} ·{" "}
                                {hoveredHeatmapDay.level === 0
                                  ? "No contributions"
                                  : `Level ${hoveredHeatmapDay.level} activity`}
                              </span>
                            ) : (
                              "Last 26 weeks"
                            )}
                          </span>
                          <div className="flex items-center gap-1">
                            <span>Less</span>
                            {HEATMAP_COLORS.map((cls, idx) => (
                              <span
                                key={idx}
                                className={`size-3 rounded-[3px] ${cls}`}
                              />
                            ))}
                            <span>More</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-4 text-xs text-[#7B8FA3]">
                        Sync GitHub to load your contribution heatmap.
                      </p>
                    )}

                    <div className="mt-4 flex items-center justify-between border-t border-[#1E2936] pt-3 text-xs text-[#9CB0C4]">
                      <span>
                        Neptune Points: <strong className="text-[#F4F7F5]">{data.points} pts</strong>
                      </span>
                      <span>
                        Best Streak: <strong className="text-[#F4F7F5]">{data.bestStreak}d</strong>
                      </span>
                    </div>
                  </section>

                  {/* Developer Snapshot */}
                  <section className="flex flex-1 flex-col justify-between rounded-2xl bg-black p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h2
                          className="text-base font-bold text-[#F4F7F5]"
                          style={{ fontFamily: "var(--font-display), sans-serif" }}
                        >
                          Developer Snapshot
                        </h2>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9CB0C4]">
                          <Sparkles size={12} className="text-[#2DD4BF]" />
                          {data.scanCount} scans
                        </span>
                      </div>

                      <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                        <div className="rounded-xl bg-white/[0.03] p-3">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CB0C4]">
                            Avg Score
                          </p>
                          <p className="mt-1 text-base font-extrabold tabular-nums text-[#1FD073]">
                            {data.scanCount > 0 ? `${data.averageScore}/100` : "—"}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/[0.03] p-3">
                          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#9CB0C4]">
                            <Rocket size={10} className="text-[#FF5C7A]" />
                            Shipped
                          </p>
                          <p className="mt-1 text-base font-extrabold tabular-nums text-[#F4F7F5]">
                            {data.totalDeployments.toLocaleString()}
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/[0.03] p-3">
                          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#9CB0C4]">
                            <Star size={10} className="text-[#FFB020]" />
                            Stars
                          </p>
                          <p className="mt-1 flex items-center gap-1.5 text-base font-extrabold tabular-nums text-[#F4F7F5]">
                            <span>{data.totalStars.toLocaleString()}</span>
                            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#7B8FA3]">
                              <GitFork size={10} />
                              {data.totalForks}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9CB0C4]">
                            <Code2 size={12} className="text-[#2DD4BF]" />
                            Top Languages
                          </span>
                          <span className="text-[11px] text-[#7B8FA3]">
                            {data.languageCount} total
                          </span>
                        </div>
                        {data.topLanguages.length > 0 ? (
                          <div className="flex flex-wrap gap-3">
                            {data.topLanguages.slice(0, 6).map((lang) => (
                              <div
                                key={lang}
                                title={lang}
                                aria-label={lang}
                                className="group/lang relative flex size-[72px] cursor-pointer items-center justify-center rounded-2xl bg-white/[0.04] transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.1]"
                              >
                                <TechStackIcon name={lang} size={44} />
                                <span className="pointer-events-none absolute -bottom-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0B0F14] px-2 py-0.5 text-[10px] font-bold text-[#F4F7F5] opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-150 group-hover/lang:opacity-100">
                                  {lang}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-[#7B8FA3]">
                            Sync GitHub to load your repository languages.
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#1E2936] pt-3">
                      {data.recentScans[0] ? (
                        <Link
                          href={`/card/${data.recentScans[0].id}`}
                          className="flex items-center justify-between rounded-xl border border-[#243242] bg-black px-3.5 py-2.5 text-xs font-bold text-[#F4F7F5] transition-colors hover:border-[#1FD073] hover:text-[#1FD073]"
                        >
                          <span>Latest share card ({data.recentScans[0].repoName})</span>
                          <ArrowRight size={13} className="text-[#1FD073]" />
                        </Link>
                      ) : (
                        <Link
                          href="/scan"
                          className="flex items-center justify-between rounded-xl border border-[#243242] bg-black px-3.5 py-2.5 text-xs font-bold text-[#F4F7F5] transition-colors hover:border-[#1FD073] hover:text-[#1FD073]"
                        >
                          <span>Scan a repository to unlock share cards</span>
                          <ArrowRight size={13} className="text-[#1FD073]" />
                        </Link>
                      )}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {activeTab === "scans" && (
            <section key="scans" className="profile-enter space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-[#9CB0C4]">
                  Showing {data.recentScans.length} of {data.scanCount} scanned repositories
                </p>
                {data.scanCount > 0 && (
                  <Link
                    href="/history"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1FD073] hover:underline"
                  >
                    Browse full history
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              {data.recentScans.length === 0 ? (
                <div className="rounded-2xl border border-[#1E2936] bg-black p-10 text-center">
                  <p className="text-sm font-bold text-[#F4F7F5]">No scans recorded yet</p>
                  <p className="mt-1 text-xs text-[#9CB0C4]">
                    Run your first repository scan to populate your showcase grid.
                  </p>
                  <Link
                    href="/scan"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1FD073] px-4 py-2 text-xs font-bold text-[#052E16]"
                  >
                    Scan a repo
                    <ArrowRight size={13} />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {data.recentScans.map((scan) => (
                    <ScanShowcaseCard key={scan.id} scan={scan} />
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "stack" && (
            <div key="stack" className="profile-enter grid gap-5 md:grid-cols-2">
              <section className="rounded-2xl bg-black p-5">
                <div className="flex items-center justify-between">
                  <h2
                    className="flex items-center gap-2 text-base font-bold text-[#F4F7F5]"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    <Code2 size={17} className="text-[#2DD4BF]" />
                    GitHub Language Stack
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#9CB0C4]">
                    {data.languageCount} languages
                  </span>
                </div>
                {data.topLanguages.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {data.topLanguages.map((lang) => (
                      <div
                        key={lang}
                        title={lang}
                        aria-label={lang}
                        className="group/tech relative flex size-16 cursor-pointer items-center justify-center rounded-2xl bg-white/[0.04] transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.1]"
                      >
                        <TechStackIcon name={lang} size={38} />
                        <span className="pointer-events-none absolute -bottom-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0B0F14] px-2 py-0.5 text-[10px] font-bold text-[#F4F7F5] opacity-0 shadow-lg ring-1 ring-white/10 transition-opacity duration-150 group-hover/tech:opacity-100">
                          {lang}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-[#7B8FA3]">
                    Sync GitHub to load your repository languages.
                  </p>
                )}

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[#1E2936] pt-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8FA3]">
                      Stars
                    </p>
                    <p className="mt-1 text-lg font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalStars.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8FA3]">
                      Forks
                    </p>
                    <p className="mt-1 text-lg font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalForks.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7B8FA3]">
                      Deployments
                    </p>
                    <p className="mt-1 text-lg font-extrabold tabular-nums text-[#F4F7F5]">
                      {data.totalDeployments.toLocaleString()}
                    </p>
                  </div>
                </div>
              </section>

              <section className="flex flex-col justify-between rounded-2xl bg-black p-5">
                <div>
                  <h2
                    className="flex items-center gap-2 text-base font-bold text-[#F4F7F5]"
                    style={{ fontFamily: "var(--font-display), sans-serif" }}
                  >
                    <FolderGit2 size={17} className="text-[#1FD073]" />
                    Explore Neptune
                  </h2>
                  <p className="mt-1 text-xs text-[#9CB0C4]">
                    Compare repository architectures or see how your streak and score rank.
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  <Link
                    href="/compare"
                    className="flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 text-xs font-bold text-[#F4F7F5] transition-colors hover:bg-white/[0.08]"
                  >
                    Compare repositories
                    <ArrowRight size={13} className="text-[#1FD073]" />
                  </Link>
                  <Link
                    href="/leaderboard"
                    className="flex items-center justify-between rounded-xl bg-white/[0.04] px-4 py-3 text-xs font-bold text-[#F4F7F5] transition-colors hover:bg-white/[0.08]"
                  >
                    View leaderboard
                    <ArrowRight size={13} className="text-[#1FD073]" />
                  </Link>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-5 border-t border-[#1E2936] bg-black/95 py-2 backdrop-blur-md lg:hidden"
      >
        <Link
          href="/dashboard"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#9CB0C4]"
        >
          <Home size={18} />
          Home
        </Link>
        <Link
          href="/scan"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#1FD073]"
        >
          <Plus size={18} />
          Scan
        </Link>
        <Link
          href="/leaderboard"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#9CB0C4]"
        >
          <Trophy size={18} />
          Ranks
        </Link>
        <Link
          href="/notifications"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#9CB0C4]"
        >
          <Bell size={18} />
          Alerts
        </Link>
        <Link
          href="/profile"
          className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#1FD073]"
        >
          <UserIcon size={18} />
          Profile
        </Link>
      </nav>

      {/* Unified Edit Profile Modal */}
      {editModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !savingProfile) {
              setEditModalOpen(false);
            }
          }}
        >
          <div className="profile-enter max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-[#0B0F14] p-6 shadow-2xl ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="edit-profile-title"
                className="text-lg font-bold text-[#F4F7F5]"
                style={{ fontFamily: "var(--font-display), sans-serif" }}
              >
                Edit Profile
              </h2>
              <button
                type="button"
                disabled={savingProfile}
                onClick={() => setEditModalOpen(false)}
                aria-label="Close edit profile modal"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/[0.06] text-[#9CB0C4] transition-colors hover:bg-white/[0.12] hover:text-[#F4F7F5]"
              >
                <X size={15} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-5 space-y-5">
              {/* Cover Image */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9CB0C4]">
                    <ImageIcon size={13} className="text-[#2DD4BF]" />
                    Cover Image
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={savingProfile}
                      onClick={() => coverFileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold text-[#2DD4BF] transition-colors hover:bg-white/[0.12]"
                    >
                      <Upload size={11} />
                      Upload
                    </button>
                    {draftCoverUrl && (
                      <button
                        type="button"
                        disabled={savingProfile}
                        onClick={() => setDraftCoverUrl("")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold text-[#FF5C7A] transition-colors hover:bg-white/[0.12]"
                      >
                        <Trash2 size={11} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                <div className="relative h-24 w-full overflow-hidden rounded-xl bg-black">
                  {draftCoverUrl ? (
                    <img
                      src={draftCoverUrl}
                      alt="Cover preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="h-full w-full opacity-50"
                      style={{
                        background:
                          "radial-gradient(circle at 25% 30%, #2DD4BF44, transparent 60%), radial-gradient(circle at 75% 40%, #1FD07333, transparent 60%)",
                      }}
                    />
                  )}
                </div>
                <input
                  ref={coverFileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={(e) => handleImageFileSelect(e, setDraftCoverUrl)}
                  className="hidden"
                  aria-label="Upload cover image"
                />
                <input
                  type="url"
                  value={draftCoverUrl.startsWith("data:") ? "" : draftCoverUrl}
                  onChange={(e) => setDraftCoverUrl(e.target.value)}
                  placeholder="Or paste cover image URL (https://...)"
                  aria-label="Cover image URL"
                  className="mt-2 w-full rounded-xl bg-black px-3 py-2 text-xs text-[#F4F7F5] placeholder-[#7B8FA3] ring-1 ring-white/10 focus:outline-none focus:ring-[#2DD4BF]"
                />
              </div>

              {/* Profile Picture */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9CB0C4]">
                    Profile Picture
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={savingProfile}
                      onClick={() => avatarFileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold text-[#2DD4BF] transition-colors hover:bg-white/[0.12]"
                    >
                      <Upload size={11} />
                      Upload
                    </button>
                    {draftAvatarUrl && (
                      <button
                        type="button"
                        disabled={savingProfile}
                        onClick={() => setDraftAvatarUrl("")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold text-[#FF5C7A] transition-colors hover:bg-white/[0.12]"
                      >
                        <Trash2 size={11} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar
                    username={data.username}
                    avatarUrl={draftAvatarUrl || undefined}
                    size={56}
                    rounded="full"
                  />
                  <input
                    ref={avatarFileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={(e) => handleImageFileSelect(e, setDraftAvatarUrl)}
                    className="hidden"
                    aria-label="Upload profile picture"
                  />
                  <input
                    type="url"
                    value={draftAvatarUrl.startsWith("data:") ? "" : draftAvatarUrl}
                    onChange={(e) => setDraftAvatarUrl(e.target.value)}
                    placeholder="Or paste avatar image URL (https://...)"
                    aria-label="Profile picture URL"
                    className="min-w-0 flex-1 rounded-xl bg-black px-3 py-2 text-xs text-[#F4F7F5] placeholder-[#7B8FA3] ring-1 ring-white/10 focus:outline-none focus:ring-[#2DD4BF]"
                  />
                </div>
              </div>

              {/* Display Name */}
              <div>
                <label
                  htmlFor="edit-display-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CB0C4]"
                >
                  Display Name
                </label>
                <input
                  id="edit-display-name"
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={80}
                  className="w-full rounded-xl bg-black px-3.5 py-2.5 text-sm font-semibold text-[#F4F7F5] ring-1 ring-white/10 focus:outline-none focus:ring-[#1FD073]"
                />
              </div>

              {/* Developer Bio */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="edit-bio"
                    className="block text-xs font-bold uppercase tracking-wider text-[#9CB0C4]"
                  >
                    Bio
                  </label>
                  <span className="text-[11px] text-[#7B8FA3]">{draftBio.length}/280</span>
                </div>
                <textarea
                  id="edit-bio"
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  maxLength={280}
                  rows={3}
                  placeholder="Write a short developer bio..."
                  className="w-full rounded-xl bg-black px-3.5 py-2.5 text-sm text-[#F4F7F5] placeholder-[#7B8FA3] ring-1 ring-white/10 focus:outline-none focus:ring-[#1FD073]"
                />
              </div>

              {profileError && (
                <p role="alert" className="text-xs font-semibold text-[#FF5C7A]">
                  {profileError}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={savingProfile}
                  onClick={() => setEditModalOpen(false)}
                  className="cursor-pointer rounded-full bg-white/[0.06] px-4 py-2 text-xs font-bold text-[#C7D3DF] transition-colors hover:bg-white/[0.12]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="cursor-pointer rounded-full bg-[#1FD073] px-5 py-2 text-xs font-bold text-[#052E16] shadow-[0_3px_0_0_#118B4B] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {savingProfile ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
