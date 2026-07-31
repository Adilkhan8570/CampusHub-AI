const NotesSkeleton = () => {
  return (
    <div className="mt-10 grid gap-7 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">

      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-3xl bg-white shadow-lg dark:bg-slate-900"
        >
          <div className="h-32 bg-slate-200 dark:bg-slate-700"></div>

          <div className="space-y-4 p-6">

            <div className="h-5 rounded bg-slate-200 dark:bg-slate-700"></div>

            <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-700"></div>

            <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700"></div>

            <div className="mt-6 flex justify-between">

              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700"></div>

              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700"></div>

              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700"></div>

            </div>

          </div>
        </div>
      ))}

    </div>
  );
};

export default NotesSkeleton;