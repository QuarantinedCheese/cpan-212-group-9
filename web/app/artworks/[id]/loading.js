import PageHeader from "@/app/components/header";


export default function Loading() {
  return (
    <>
      <PageHeader />
      <main>
        <div className="statusState" role="status" aria-live="polite">
          <strong>Loading artwork...</strong>
        </div>
      </main>
    </>
  );
}