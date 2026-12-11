import { Button } from "@/components/ui";
export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">LET’S FIND YOUR WAY</p>
      <h1>404</h1>
      <h2>This page could not be found.</h2>
      <p>Explore the service directory or return to the homepage.</p>
      <div className="related-links" style={{ justifyContent: "center" }}>
        <Button href="/">Return home</Button>
        <Button href="/services" secondary>
          Explore services
        </Button>
      </div>
    </section>
  );
}
