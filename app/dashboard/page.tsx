import Link from 'next/link';
import { SignOutButton } from '@/components/sign-out-button';
import { ErdDiagram } from '@/components/erd-svg';

const TABLES = [
  {
    name: 'profiles',
    color: 'blue',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'full_name', type: 'text' },
      { name: 'phone_number', type: 'text' },
      { name: 'role', type: 'enum', note: 'patient|doctor|admin|moderator' },
      { name: 'avatar_url', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
      { name: 'updated_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'doctors',
    color: 'green',
    columns: [
      { name: 'id', type: 'uuid', pk: true, fk: 'profiles.id' },
      { name: 'specialty', type: 'text' },
      { name: 'qualifications', type: 'text[]' },
      { name: 'registration_number', type: 'text' },
      { name: 'appointment_fee', type: 'numeric' },
      { name: 'chamber_info', type: 'jsonb' },
      { name: 'is_verified', type: 'bool' },
      { name: 'bio', type: 'text' },
      { name: 'availability_status', type: 'enum', note: 'online|offline|on_leave' },
    ],
  },
  {
    name: 'appointments',
    color: 'purple',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'patient_id', type: 'uuid', fk: 'profiles.id' },
      { name: 'doctor_id', type: 'uuid', fk: 'doctors.id' },
      { name: 'status', type: 'enum', note: 'requested|confirmed|cancelled|completed|no_show' },
      { name: 'appointment_type', type: 'enum', note: 'online|chamber' },
      { name: 'scheduled_time', type: 'timestamptz' },
      { name: 'notes', type: 'text' },
      { name: 'meeting_link', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
      { name: 'attached_files', type: 'jsonb' },
    ],
  },
  {
    name: 'vault_items',
    color: 'amber',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'owner_id', type: 'uuid', fk: 'profiles.id' },
      { name: 'family_member_name', type: 'text' },
      { name: 'file_url', type: 'text' },
      { name: 'file_name', type: 'text' },
      { name: 'category', type: 'enum', note: 'prescription|lab_report|radiology|discharge_summary|other' },
      { name: 'tags', type: 'text[]' },
      { name: 'uploaded_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'posts',
    color: 'rose',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'author_id', type: 'uuid', fk: 'profiles.id' },
      { name: 'content', type: 'text' },
      { name: 'media_urls', type: 'text[]' },
      { name: 'tags', type: 'text[]' },
      { name: 'is_moderated', type: 'bool' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
  {
    name: 'post_interactions',
    color: 'cyan',
    columns: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'post_id', type: 'uuid', fk: 'posts.id' },
      { name: 'user_id', type: 'uuid', fk: 'profiles.id' },
      { name: 'type', type: 'enum', note: 'like|comment' },
      { name: 'content', type: 'text' },
      { name: 'created_at', type: 'timestamptz' },
    ],
  },
];


const COLOR_MAP: Record<string, { bg: string; border: string; badge: string; header: string; dot: string }> = {
  blue:   { bg: 'bg-blue-950/30',   border: 'border-blue-700/40',   badge: 'bg-blue-900/60 text-blue-300',   header: 'bg-blue-900/50 text-blue-200',   dot: 'bg-blue-400' },
  green:  { bg: 'bg-green-950/30',  border: 'border-green-700/40',  badge: 'bg-green-900/60 text-green-300',  header: 'bg-green-900/50 text-green-200',  dot: 'bg-green-400' },
  purple: { bg: 'bg-purple-950/30', border: 'border-purple-700/40', badge: 'bg-purple-900/60 text-purple-300', header: 'bg-purple-900/50 text-purple-200', dot: 'bg-purple-400' },
  amber:  { bg: 'bg-amber-950/30',  border: 'border-amber-700/40',  badge: 'bg-amber-900/60 text-amber-300',  header: 'bg-amber-900/50 text-amber-200',  dot: 'bg-amber-400' },
  rose:   { bg: 'bg-rose-950/30',   border: 'border-rose-700/40',   badge: 'bg-rose-900/60 text-rose-300',   header: 'bg-rose-900/50 text-rose-200',   dot: 'bg-rose-400' },
  cyan:   { bg: 'bg-cyan-950/30',   border: 'border-cyan-700/40',   badge: 'bg-cyan-900/60 text-cyan-300',   header: 'bg-cyan-900/50 text-cyan-200',   dot: 'bg-cyan-400' },
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="px-6 py-5 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-slate-400 hover:text-white transition-colors text-sm">
              ← Home
            </Link>
            <div className="w-px h-4 bg-slate-700" />
            <div className="flex items-center gap-2">
              <span className="text-xl">🏥</span>
              <div>
                <h1 className="text-lg font-bold text-white">Schema Dashboard</h1>
                <p className="text-xs text-slate-400">HealthCare Database — 6 tables, 7 FK relationships</p>
              </div>
            </div>
          </div>
          <SignOutButton className="text-sm text-slate-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-slate-800" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-10">

        {/* ERD Diagram */}
        <section>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Entity Relationship Diagram
          </h2>
          <ErdDiagram />
        </section>

        {/* Central hub note */}
        <div className="flex items-center gap-3 bg-blue-950/30 border border-blue-700/30 rounded-xl px-5 py-3 text-sm">
          <span className={`w-2.5 h-2.5 rounded-full ${COLOR_MAP.blue.dot} shrink-0`} />
          <span className="text-blue-200 font-medium">profiles</span>
          <span className="text-slate-400">
            is the central hub — 5 other tables reference it directly as user identity.
          </span>
        </div>

        {/* Table Cards */}
        <section>
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
            Tables &amp; Columns
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {TABLES.map((table) => {
              const c = COLOR_MAP[table.color];
              const fkCount = table.columns.filter(col => col.fk).length;
              return (
                <div
                  key={table.name}
                  className={`rounded-2xl border ${c.border} ${c.bg} overflow-hidden`}
                >
                  {/* Card header */}
                  <div className={`px-4 py-3 ${c.header} flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                      <span className="font-mono font-bold text-sm">{table.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs opacity-70">
                      <span>{table.columns.length} cols</span>
                      {fkCount > 0 && (
                        <>
                          <span>·</span>
                          <span>{fkCount} FK</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Columns */}
                  <div className="divide-y divide-slate-800/60">
                    {table.columns.map((col) => (
                      <div key={col.name} className="flex items-center gap-2 px-4 py-2">
                        {col.pk && (
                          <span title="Primary Key" className="text-yellow-400 text-xs shrink-0">🔑</span>
                        )}
                        {col.fk && !col.pk && (
                          <span title={`FK → ${col.fk}`} className="text-slate-400 text-xs shrink-0">🔗</span>
                        )}
                        {!col.pk && !col.fk && (
                          <span className="w-4 shrink-0" />
                        )}

                        <span className="font-mono text-xs text-slate-200 flex-1 truncate">{col.name}</span>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`text-xs px-1.5 py-0.5 rounded font-mono ${c.badge}`}>
                            {col.type}
                          </span>
                          {col.fk && (
                            <span className="text-xs text-slate-500 font-mono">→ {col.fk}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* FK note if any */}
                  {'note' in (table.columns.find(c => c.note) ?? {}) && (
                    <div className="px-4 py-2 border-t border-slate-800/60">
                      {table.columns.filter(col => (col as { note?: string }).note).map((col) => (
                        <p key={col.name} className="text-xs text-slate-500 font-mono">
                          {col.name}: {(col as { note?: string }).note}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ERD-style legend */}
        <section className="flex flex-wrap gap-4 text-xs text-slate-400 pb-8">
          <span className="flex items-center gap-1.5">🔑 Primary Key</span>
          <span className="flex items-center gap-1.5">🔗 Foreign Key</span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded">text[]</span>
            Array type
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded">jsonb</span>
            JSON column
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded">enum</span>
            Constrained values (see note)
          </span>
        </section>
      </main>
    </div>
  );
}
