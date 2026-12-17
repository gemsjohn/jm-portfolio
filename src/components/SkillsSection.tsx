import { SKILL_GROUPS, STM32_REVISION_MATRIX } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 border-t border-zinc-200">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
          Technical Capabilities
        </h2>
        <p className="text-base text-slate-600 max-w-2xl">
          Full-lifecycle embedded hardware execution—from schematic architecture and multi-layer
          copper layout to bare-metal firmware and bench verification.
        </p>
      </div>

      {/* 4-column unboxed architectural skill matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col"
          >
            <h3 className="text-lg font-bold tracking-tight text-slate-900 mb-2">
              {group.title}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-5 pb-4 border-b border-zinc-100">
              {group.summary}
            </p>

            <ul className="space-y-4">
              {group.items.map((item) => (
                <li key={item.name}>
                  <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.detail}</div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </section>
  );
}
