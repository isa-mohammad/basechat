export function ErdDiagram() {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 overflow-x-auto">
      <svg
        viewBox="0 0 960 510"
        className="w-full min-w-[640px]"
        xmlns="http://www.w3.org/2000/svg"
        fontFamily="ui-monospace, monospace"
      >
        <defs>
          <marker id="ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
        </defs>

        {/* ── Arrows (drawn first, behind boxes) ── */}

        {/* 1. doctors.id → profiles.id */}
        <path d="M 200 85 C 305 85 305 228 395 228"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="198" y="68" width="56" height="15" rx="3" fill="#14532d" opacity="0.9" />
        <text x="226" y="80" fill="#86efac" fontSize="10" textAnchor="middle">id</text>

        {/* 2. appointments.patient_id → profiles.id */}
        <path d="M 200 260 C 295 260 295 252 395 252"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="198" y="244" width="74" height="15" rx="3" fill="#3b0764" opacity="0.9" />
        <text x="235" y="255" fill="#d8b4fe" fontSize="10" textAnchor="middle">patient_id</text>

        {/* 3. appointments.doctor_id → doctors.id (vertical) */}
        <path d="M 115 240 L 115 110"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="65" y="168" width="68" height="15" rx="3" fill="#3b0764" opacity="0.9"
          transform="rotate(-90 99 176)" />
        <text x="99" y="180" fill="#d8b4fe" fontSize="10" textAnchor="middle"
          transform="rotate(-90 99 176)">doctor_id</text>

        {/* 4. vault_items.owner_id → profiles.id */}
        <path d="M 200 455 C 305 455 305 276 395 276"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="198" y="438" width="66" height="15" rx="3" fill="#451a03" opacity="0.9" />
        <text x="231" y="449" fill="#fcd34d" fontSize="10" textAnchor="middle">owner_id</text>

        {/* 5. posts.author_id → profiles.id */}
        <path d="M 760 85 C 655 85 655 228 565 228"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="704" y="68" width="62" height="15" rx="3" fill="#4c0519" opacity="0.9" />
        <text x="735" y="80" fill="#fda4af" fontSize="10" textAnchor="middle">author_id</text>

        {/* 6. post_interactions.post_id → posts.id (vertical) */}
        <path d="M 845 240 L 845 110"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="795" y="168" width="52" height="15" rx="3" fill="#083344" opacity="0.9"
          transform="rotate(90 821 176)" />
        <text x="821" y="180" fill="#67e8f9" fontSize="10" textAnchor="middle"
          transform="rotate(90 821 176)">post_id</text>

        {/* 7. post_interactions.user_id → profiles.id */}
        <path d="M 760 265 C 655 265 655 252 565 252"
          stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#ah)" />
        <rect x="690" y="249" width="56" height="15" rx="3" fill="#083344" opacity="0.9" />
        <text x="718" y="260" fill="#67e8f9" fontSize="10" textAnchor="middle">user_id</text>

        {/* ── "→ id" labels at the arrowhead ends ── */}
        <text x="400" y="223" fill="#93c5fd" fontSize="9" opacity="0.7">id</text>
        <text x="400" y="247" fill="#93c5fd" fontSize="9" opacity="0.7">id</text>
        <text x="400" y="271" fill="#93c5fd" fontSize="9" opacity="0.7">id</text>
        <text x="547" y="223" fill="#93c5fd" fontSize="9" opacity="0.7" textAnchor="end">id</text>
        <text x="547" y="247" fill="#93c5fd" fontSize="9" opacity="0.7" textAnchor="end">id</text>
        <text x="115" y="120" fill="#86efac" fontSize="9" opacity="0.7" textAnchor="middle">id</text>
        <text x="845" y="120" fill="#fda4af" fontSize="9" opacity="0.7" textAnchor="middle">id</text>

        {/* ── Table boxes (drawn on top of arrows) ── */}

        {/* profiles — blue, center hub */}
        <rect x="395" y="190" width="170" height="155" rx="10"
          fill="rgba(15,23,42,0.95)" stroke="#3b82f6" strokeWidth="2" />
        <rect x="395" y="190" width="170" height="30" rx="10"
          fill="#1e40af" />
        <rect x="395" y="208" width="170" height="12" fill="#1e40af" />
        <text x="480" y="211" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">profiles</text>
        <line x1="395" y1="220" x2="565" y2="220" stroke="#2563eb" strokeWidth="1" />
        <text x="413" y="237" fill="#93c5fd" fontSize="11">🔑 id: uuid</text>
        <text x="413" y="253" fill="#64748b" fontSize="11">full_name: text</text>
        <text x="413" y="269" fill="#64748b" fontSize="11">role: enum</text>
        <text x="413" y="285" fill="#64748b" fontSize="11">phone_number: text</text>
        <text x="413" y="301" fill="#64748b" fontSize="11">avatar_url: text</text>
        <text x="413" y="317" fill="#64748b" fontSize="11">created_at: ts</text>
        <text x="413" y="333" fill="#64748b" fontSize="11">updated_at: ts</text>

        {/* doctors — green */}
        <rect x="30" y="60" width="170" height="50" rx="10"
          fill="rgba(20,83,45,0.85)" stroke="#22c55e" strokeWidth="2" />
        <text x="115" y="82" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">doctors</text>
        <text x="115" y="99" fill="#86efac" fontSize="10" textAnchor="middle">🔑 id → profiles.id</text>

        {/* appointments — purple */}
        <rect x="30" y="235" width="170" height="50" rx="10"
          fill="rgba(59,7,100,0.85)" stroke="#a855f7" strokeWidth="2" />
        <text x="115" y="257" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">appointments</text>
        <text x="115" y="274" fill="#d8b4fe" fontSize="10" textAnchor="middle">patient_id, doctor_id</text>

        {/* vault_items — amber */}
        <rect x="30" y="430" width="170" height="50" rx="10"
          fill="rgba(69,26,3,0.85)" stroke="#f59e0b" strokeWidth="2" />
        <text x="115" y="452" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">vault_items</text>
        <text x="115" y="469" fill="#fcd34d" fontSize="10" textAnchor="middle">owner_id → profiles.id</text>

        {/* posts — rose */}
        <rect x="760" y="60" width="170" height="50" rx="10"
          fill="rgba(76,5,25,0.85)" stroke="#f43f5e" strokeWidth="2" />
        <text x="845" y="82" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">posts</text>
        <text x="845" y="99" fill="#fda4af" fontSize="10" textAnchor="middle">author_id → profiles.id</text>

        {/* post_interactions — cyan */}
        <rect x="760" y="235" width="170" height="50" rx="10"
          fill="rgba(8,51,68,0.85)" stroke="#06b6d4" strokeWidth="2" />
        <text x="845" y="257" fill="white" fontSize="13" fontWeight="bold" textAnchor="middle">post_interactions</text>
        <text x="845" y="274" fill="#67e8f9" fontSize="10" textAnchor="middle">post_id, user_id</text>
      </svg>
    </div>
  );
}
