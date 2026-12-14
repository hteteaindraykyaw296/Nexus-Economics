import { useState } from "react";
import { Camera } from "lucide-react";
import { mediaCredits } from "../data/mediaCredits";
export function DocumentaryImage({
  id,
  priority = false,
  details = false,
}: {
  id: string;
  priority?: boolean;
  details?: boolean;
}) {
  const [failed, fail] = useState(false);
  const item = mediaCredits.find((p) => p.id === id)!;
  const root = import.meta.env.BASE_URL;
  return (
    <figure className="documentary" lang="en">
      {failed ? (
        <p>{item.alt}</p>
      ) : (
        <img
          src={root + item.localPath}
          srcSet={
            root + item.smallPath + " 640w, " + root + item.localPath + " 1440w"
          }
          sizes={
            details
              ? "(max-width: 820px) 92vw, 360px"
              : "(max-width: 820px) 92vw, (max-width: 1500px) 49vw, 740px"
          }
          width="1440"
          height={item.height}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          onError={() => fail(true)}
          alt={item.alt}
        />
      )}
      <figcaption>
        <Camera size={16} aria-hidden="true" />
        <span>
          <a href={item.sourceUrl}>{item.title}</a> · Photo by{" "}
          {item.photographer} · <a href={item.licenseUrl}>{item.license}</a> ·
          Resized
        </span>
      </figcaption>
    </figure>
  );
}
