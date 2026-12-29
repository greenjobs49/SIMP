// Replace these two values when the advertisement is ready.
const AD_URL = "#";
const AD_IMAGE = "/ecosystem/advertisement-placeholder.svg";

export function AdBanner() {
  const newTabProps = AD_URL === "#" ? {} : { target: "_blank", rel: "noopener noreferrer" };

  return (
    <section
      aria-label="Advertisement"
      className="bg-background px-4 py-12 lg:px-[max(5%,calc((100%-72rem)/2))] lg:py-20"
    >
      <div className="mx-auto max-w-[66rem]">
        <a
          href={AD_URL}
          {...newTabProps}
          className="block aspect-[1040/276] cursor-pointer overflow-hidden rounded-[25px] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-dropdown)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <img
            src={AD_IMAGE}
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
