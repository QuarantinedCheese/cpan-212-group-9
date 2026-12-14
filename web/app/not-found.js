// Shown for any URL that doesn't match a page, and whenever a page calls notFound().
export default function NotFound() {
  return (
    <main>
      <section className="statusState" role="alert">
        <strong>Page not found</strong>
        <span>That page or artwork does not exist. Check the address or browse the collection.</span>
      </section>
    </main>
  );
}