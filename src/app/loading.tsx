import { Container } from "@/components/layout/container";

export default function Loading() {
  return (
    <Container className="flex min-h-[70vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-2 border-border" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent" />
        </div>
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </Container>
  );
}
