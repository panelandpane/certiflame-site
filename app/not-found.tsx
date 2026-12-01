import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28">
      <h1 className="text-5xl font-extrabold tracking-[-0.03em]">Page not found</h1>
      <p className="mt-4 text-lg text-ink-2">That page doesn’t exist. Try one of our fire door ranges instead.</p>
      <div className="mt-8 flex flex-wrap gap-3.5">
        <ButtonLink href="/fire-doors/sans-1253">SANS-tested doors</ButtonLink>
        <ButtonLink href="/fire-doors/fd30" variant="dark">FD30 / BS doors</ButtonLink>
      </div>
    </Container>
  );
}
