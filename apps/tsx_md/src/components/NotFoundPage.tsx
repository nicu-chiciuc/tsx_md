export function NotFoundPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-white px-6">
      <div className="max-w-prose">
        <p className="text-sm uppercase tracking-wide text-gray-500">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-gray-900">Not found</h1>
        <p className="mt-3 text-gray-600">That page is not part of tsx.md.</p>
      </div>
    </main>
  );
}
