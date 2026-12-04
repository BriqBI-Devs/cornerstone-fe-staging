export function EmailSettings() {
  return (
    <section className="content-start rounded-xl border border-admin-line bg-white p-5">
      <h2 className="text-sm font-semibold">Email</h2>
      <p className="mt-0.5 text-xs text-admin-muted">Sender and email settings for the intranet.</p>
      <p className="mt-5 rounded-lg border border-dashed border-admin-line px-4 py-3 text-sm text-admin-muted">
        <span className="font-semibold text-brand-navy">Pending configuration.</span> The mail service is not set up yet.
        Once the mail features are built, the sender address and delivery settings will be configured here.
      </p>
    </section>
  );
}
