import { WA_URL } from "@/lib/site";

export default function WhiteLabel() {
  return (
    <section
      id="white-label"
      className="wrap white-label"
      aria-labelledby="white-label-title"
    >
      <h2 id="white-label-title">White-label</h2>
      <p>
        Contabilidades, ERPs e agências podem oferecer nossos produtos com a
        própria marca.{" "}
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Conversar sobre white-label
        </a>
      </p>
    </section>
  );
}
