export default function RunsTable({ runs }) {
  if (!runs?.length) {
    return (
      <div className="bg-neutral-700/50 rounded-lg p-8 text-center">
        <p className="text-gray-400">No runs yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[960px] rounded-lg border border-neutral-700/60 overflow-hidden">
        <div
          className="grid grid-cols-[1fr_2fr_2fr_1fr_1fr_1fr_2fr_2fr] gap-2 px-4 py-3 bg-neutral-800/50 text-xs font-medium text-gray-400 uppercase tracking-wider"
          role="row"
        >
          <div className="text-left">#</div>
          <div className="text-left">Module</div>
          <div className="text-left">Requested By</div>
          <div className="text-left">Total</div>
          <div className="text-left">Success</div>
          <div className="text-left">Failed</div>
          <div className="text-left">Started</div>
          <div className="text-left">Finished</div>
        </div>
        <div className="divide-y divide-neutral-700">
          {runs.map((r) => (
            <div
              key={r.id}
              className="grid grid-cols-[1fr_2fr_2fr_1fr_1fr_1fr_2fr_2fr] gap-2 px-4 py-4 hover:bg-neutral-700/50 transition-colors duration-150"
              role="row"
            >
              <div className="whitespace-nowrap text-sm font-medium text-white">
                {r.id}
              </div>

              <div className="whitespace-nowrap text-sm text-gray-300">
                {r.module?.code} - {r.module?.name}
              </div>

              <div className="whitespace-nowrap text-sm text-gray-300">
                {r.requestedByEmail}
              </div>

              <div className="whitespace-nowrap text-sm text-gray-300">
                {r.totalCount}
              </div>

              <div className="whitespace-nowrap text-sm text-green-400">
                {r.successCount}
              </div>

              <div className="whitespace-nowrap text-sm text-red-400">
                {r.failureCount}
              </div>

              <div className="whitespace-nowrap text-sm text-gray-300">
                {new Date(r.startedAt).toLocaleString()}
              </div>

              <div className="whitespace-nowrap text-sm text-gray-300">
                {r.finishedAt ? new Date(r.finishedAt).toLocaleString() : "-"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
