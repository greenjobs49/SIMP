// Replace these two values when the second advertisement is ready.
const SECOND_AD_URL = "#";
const SECOND_AD_IMAGE = "/ecosystem/advertisement-placeholder.svg";

export function SecondAdBanner() {
  const newTabProps = SECOND_AD_URL === "#" ? {} : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section
      aria-label="Second advertisement"
      className="bg-background px-4 py-12 lg:px-[max(5%,calc((100%-72rem)/2))] lg:py-20"
    >
      <div className="mx-auto max-w-[66rem]">
        <a
          href={SECOND_AD_URL}
          {...newTabProps}
          className="block aspect-[1040/276] cursor-pointer overflow-hidden rounded-[25px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-dropdown)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <img
            src={SECOND_AD_IMAGE}
            alt="Advertisement"
            width={1040}
            height={276}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </a>
      </div>
    </section>
  );
}
