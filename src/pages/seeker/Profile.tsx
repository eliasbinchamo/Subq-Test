import { useState, type FormEvent, type KeyboardEvent } from "react";
import {
  BriefcaseBusiness,
  Check,
  FileText,
  MapPin,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Field,
  Input,
  Progress,
  Switch,
  Textarea,
} from "@/components/ui";
import { useApp } from "@/lib/store";
import { formatDate } from "@/lib/format";

interface ExperienceEntry {
  id: number;
  title: string;
  company: string;
  period: string;
}

const initialExperience: ExperienceEntry[] = [
  { id: 1, title: "Senior Product Designer", company: "Fieldnote", period: "2022 — Present" },
  { id: 2, title: "Product Designer", company: "Arc Studio", period: "2019 — 2022" },
];

export function SeekerProfile() {
  const { seeker, toast } = useApp();
  const [form, setForm] = useState({
    fullName: seeker.fullName,
    email: seeker.email,
    headline: seeker.headline ?? "",
    location: seeker.location ?? "",
    phone: "+1 (415) 555-0134",
    bio: "Product designer focused on design systems and developer tools. I like turning dense workflows into interfaces that feel obvious. Currently in San Francisco, open to hybrid or remote.",
  });
  const [skills, setSkills] = useState(["Figma", "Design Systems", "Prototyping", "User Research"]);
  const [skillDraft, setSkillDraft] = useState("");
  const [experience, setExperience] = useState(initialExperience);
  const [showExperienceForm, setShowExperienceForm] = useState(false);
  const [newExperience, setNewExperience] = useState({ title: "", company: "", period: "" });
  const [resumeName, setResumeName] = useState<string | null>("Maya-Chen-Resume-2026.pdf");
  const [openToWork, setOpenToWork] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  const set = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const addSkill = () => {
    const value = skillDraft.trim();
    if (!value) return;
    if (skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
      toast("Skill already added");
      setSkillDraft("");
      return;
    }
    setSkills((prev) => [...prev, value]);
    setSkillDraft("");
  };

  const onSkillKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill();
    }
  };

  const addExperience = () => {
    if (!newExperience.title || !newExperience.company) {
      toast("Add a title and company first");
      return;
    }
    setExperience((prev) => [
      ...prev,
      { id: Date.now(), ...newExperience, period: newExperience.period || "2026 — Present" },
    ]);
    setNewExperience({ title: "", company: "", period: "" });
    setShowExperienceForm(false);
    toast("Experience added");
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    toast("Profile saved", "Your changes are live for this demo session.");
  };

  const completeness = Math.round(
    ([form.headline, form.location, form.bio, resumeName, skills.length >= 5 ? "yes" : ""].filter(Boolean).length / 5) * 100,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Job seeker
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            This is what employers see when you apply.
          </p>
        </div>
        <Button type="submit" form="profile-form">
          Save changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form id="profile-form" onSubmit={submit} className="min-w-0 space-y-6">
          {/* Personal information */}
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={form.fullName} size="lg" />
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold">Personal information</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Your name, contact details, and how you introduce yourself.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast("Photo upload", "Image uploads are not wired up in this demo.")}
              >
                Change photo
              </Button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="profile-name">
                <Input id="profile-name" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
              </Field>
              <Field label="Email" htmlFor="profile-email">
                <Input id="profile-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field label="Headline" htmlFor="profile-headline">
                <Input
                  id="profile-headline"
                  value={form.headline}
                  onChange={(e) => set("headline", e.target.value)}
                  placeholder="Product Designer · Design systems"
                />
              </Field>
              <Field label="Location" htmlFor="profile-location">
                <Input
                  id="profile-location"
                  value={form.location}
                  onChange={(e) => set("location", e.target.value)}
                  placeholder="City, State"
                />
              </Field>
              <Field label="Phone" htmlFor="profile-phone" optional>
                <Input id="profile-phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
              <div className="hidden sm:block" />
              <div className="sm:col-span-2">
                <Field label="About you" htmlFor="profile-bio" hint="A short paragraph works better than a list of adjectives.">
                  <Textarea
                    id="profile-bio"
                    value={form.bio}
                    onChange={(e) => set("bio", e.target.value)}
                    className="min-h-28"
                  />
                </Field>
              </div>
            </div>
          </Card>

          {/* Skills */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Skills</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">Used to match you with relevant roles.</p>
              </div>
              <Badge variant="outline">{skills.length} added</Badge>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary py-1 pl-2.5 pr-1 text-xs font-medium"
                >
                  {skill}
                  <button
                    type="button"
                    aria-label={`Remove ${skill}`}
                    onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                    className="rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <Input
                value={skillDraft}
                onChange={(e) => setSkillDraft(e.target.value)}
                onKeyDown={onSkillKeyDown}
                placeholder="Add a skill and press Enter"
                aria-label="Add a skill"
              />
              <Button type="button" variant="outline" onClick={addSkill}>
                <Plus />
                Add
              </Button>
            </div>
          </Card>

          {/* Experience */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Experience</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">Recent roles, newest first.</p>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={() => setShowExperienceForm((v) => !v)}>
                <Plus />
                Add
              </Button>
            </div>

            <ul className="mt-4 divide-y divide-border border-y border-border">
              {experience.map((entry) => (
                <li key={entry.id} className="flex items-start gap-3 py-3.5">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted">
                    <BriefcaseBusiness className="size-3.5" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-tight">{entry.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {entry.company} · {entry.period}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove ${entry.title}`}
                    onClick={() => setExperience((prev) => prev.filter((e) => e.id !== entry.id))}
                  >
                    <Trash2 />
                  </Button>
                </li>
              ))}
              {experience.length === 0 && (
                <li className="py-6 text-center text-xs text-muted-foreground">No experience added yet.</li>
              )}
            </ul>

            {showExperienceForm && (
              <div className="mt-4 rounded-lg border border-border bg-muted/30 p-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label="Title" htmlFor="exp-title">
                    <Input
                      id="exp-title"
                      value={newExperience.title}
                      onChange={(e) => setNewExperience((p) => ({ ...p, title: e.target.value }))}
                      placeholder="Product Designer"
                    />
                  </Field>
                  <Field label="Company" htmlFor="exp-company">
                    <Input
                      id="exp-company"
                      value={newExperience.company}
                      onChange={(e) => setNewExperience((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Monospace"
                    />
                  </Field>
                  <Field label="Period" htmlFor="exp-period" optional>
                    <Input
                      id="exp-period"
                      value={newExperience.period}
                      onChange={(e) => setNewExperience((p) => ({ ...p, period: e.target.value }))}
                      placeholder="2024 — Present"
                    />
                  </Field>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowExperienceForm(false)}>
                    Cancel
                  </Button>
                  <Button type="button" size="sm" onClick={addExperience}>
                    Add experience
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Resume */}
          <Card className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold">Resume</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Attached to every application unless you choose otherwise.
            </p>

            {resumeName ? (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-border px-3.5 py-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                  <FileText className="size-4" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{resumeName}</p>
                  <p className="text-xs text-muted-foreground">
                    PDF · 1.2 MB · updated {formatDate(new Date(Date.now() - 14 * 86400000).toISOString())}
                  </p>
                </div>
                <label
                  htmlFor="resume-upload"
                  className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-border bg-background px-3 text-xs font-medium shadow-2xs transition-colors hover:bg-muted"
                >
                  <Upload className="size-3.5" aria-hidden />
                  Replace
                </label>
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setResumeName(file.name);
                      toast("Resume updated", file.name);
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Remove resume"
                  onClick={() => setResumeName(null)}
                >
                  <Trash2 />
                </Button>
              </div>
            ) : (
              <div className="mt-4 rounded-lg border border-dashed border-border px-4 py-8 text-center">
                <p className="text-sm font-medium">No resume attached</p>
                <p className="mt-1 text-xs text-muted-foreground">PDF, DOC, or DOCX up to 5 MB.</p>
                <label
                  htmlFor="resume-upload"
                  className="mt-4 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border px-3 text-xs font-medium hover:bg-muted"
                >
                  <Upload className="size-3.5" aria-hidden />
                  Upload resume
                </label>
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setResumeName(file.name);
                      toast("Resume uploaded", file.name);
                    }
                  }}
                />
              </div>
            )}
          </Card>
        </form>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Public preview
            </p>
            <div className="mt-4 flex flex-col items-center text-center">
              <Avatar name={form.fullName} size="lg" />
              <p className="mt-3 text-base font-semibold leading-tight">{form.fullName || "Your name"}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{form.headline || "Your headline"}</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="size-3" aria-hidden />
                {form.location || "Your location"}
              </p>
              {openToWork && (
                <Badge variant="secondary" className="mt-3 gap-1">
                  <span className="size-1.5 rounded-full bg-foreground" aria-hidden />
                  Open to work
                </Badge>
              )}
            </div>

            <div className="mt-5 border-t border-border pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Profile completeness</span>
                <span className="font-mono">{completeness}%</span>
              </div>
              <Progress value={completeness} className="mt-2" />
              <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                {completeness === 100
                  ? "Looking sharp. Your profile has everything employers expect."
                  : "Add a portfolio link and one more skill to reach 100%."}
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold">Preferences</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium">Open to work</p>
                  <p className="text-[11px] text-muted-foreground">Show a badge on your profile</p>
                </div>
                <Switch checked={openToWork} onChange={setOpenToWork} label="Open to work" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium">Public profile</p>
                  <p className="text-[11px] text-muted-foreground">Visible to employers</p>
                </div>
                <Switch checked={publicProfile} onChange={setPublicProfile} label="Public profile" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[13px] font-medium">Email alerts</p>
                  <p className="text-[11px] text-muted-foreground">Weekly matching roles</p>
                </div>
                <Switch checked={emailAlerts} onChange={setEmailAlerts} label="Email alerts" />
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold">Profile checklist</h2>
            <ul className="mt-3 space-y-2 text-xs">
              {[
                ["Headline added", Boolean(form.headline)],
                ["Location set", Boolean(form.location)],
                ["Resume attached", Boolean(resumeName)],
                ["5+ skills", skills.length >= 5],
              ].map(([label, done]) => (
                <li key={String(label)} className="flex items-center gap-2">
                  <span
                    className={
                      done
                        ? "flex size-4 items-center justify-center rounded-full bg-foreground text-background"
                        : "size-4 rounded-full border border-border"
                    }
                  >
                    {done && <Check className="size-2.5" aria-hidden />}
                  </span>
                  <span className={done ? "text-muted-foreground" : ""}>{label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
