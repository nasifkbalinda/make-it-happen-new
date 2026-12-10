import Link from "next/link";
import { cleanSlug } from "@/lib/slug";
import { BackgroundVideo, Reveal } from "./motion";
import ProjectVideoPlayer from "./ProjectVideoPlayer";

/* ------------------------------------------------------------------ */
/* Projects                                                             */
/* ------------------------------------------------------------------ */

export type ProjectCardData = {
  _id: string;
  title: string;
  category: string | null;
  description?: string | null;
  projectUrl: string | null;
  imageUrl: string | null;
  imageWidth: number | null;
  imageHeight?: number | null;
  brandColor: string | null;
  videoUrl?: string | null;
};

/** GROQ projection for ProjectCardData — keep every project query in step with it. */
export const projectCardProjection = `_id, title, category, description, projectUrl,
  "imageUrl": mainImage.asset->url,
  "imageWidth": mainImage.asset->metadata.dimensions.width,
  "imageHeight": mainImage.asset->metadata.dimensions.height,
  "brandColor": mainImage.asset->metadata.palette.dominant.background,
  "videoUrl": video.asset->url`;

/**
 * The playlist on Projects Page Settings is the exact list: only projects in it are shown, in its order.
 * Removing a project from the playlist hides it from the site. If the playlist is empty, every published
 * project is shown instead (newest first), so the page is never blank. Drops unpublished references and repeats.
 */
export function arrangeProjects<T extends { _id: string }>(playlist: (T | null)[] | null | undefined, all: T[] | null | undefined) {
  const seen = new Set<string>();
  const curated = (playlist ?? []).filter(Boolean);
  const source = curated.length ? curated : (all ?? []);
  return source.filter((project): project is T => {
    if (!project || seen.has(project._id)) return false;
    seen.add(project._id);
    return true;
  });
}

/** Small raster logos (< 500px wide) get a clean dark frame instead of upscaling blur. */
function isSmallLogo(width: number | null) {
  return Boolean(width && width < 500);
}

export function ProjectCard({
  project,
  showDescription = false,
}: {
  project: ProjectCardData;
  shape?: "tall" | "wide";
  showDescription?: boolean;
}) {
  // A video project with no live site isn't a link: its video plays and pauses right in the card.
  const playsInline = !project.projectUrl && Boolean(project.videoUrl);
  const href = project.projectUrl || "/projects";
  const external = Boolean(project.projectUrl);
  const smallLogo = isSmallLogo(project.imageWidth);
  const hasVideo = Boolean(project.videoUrl);
  const poster = project.imageUrl && !smallLogo ? `${project.imageUrl}?w=1400&auto=format` : null;
  const frameClass = hasVideo
    ? "aspect-video"
    : smallLogo
      ? "aspect-square bg-[#0b0e17]"
      : !project.imageUrl
        ? "aspect-[4/3]"
        : "";
  const media = (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-paper-raised ${frameClass}`}>
      {playsInline && project.videoUrl ? (
        <ProjectVideoPlayer src={project.videoUrl} poster={poster} title={project.title} />
      ) : project.videoUrl ? (
        <BackgroundVideo
          src={project.videoUrl}
          poster={poster}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      ) : project.imageUrl ? (
        smallLogo ? (
          <div className="flex h-full w-full items-center justify-center p-10">
            <img
              src={project.imageUrl}
              alt={`${project.title} logo`}
              width={project.imageWidth ?? 225}
              height={project.imageHeight ?? 225}
              className="max-h-[70%] max-w-[75%] object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              loading="lazy"
            />
          </div>
        ) : (
          <img
            src={`${project.imageUrl}?w=1400&auto=format`}
            alt={project.title}
            width={project.imageWidth ?? undefined}
            height={project.imageHeight ?? undefined}
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            loading="lazy"
          />
        )
      ) : (
        <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-ink/30">{project.title}</div>
      )}
      {playsInline ? null : (
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-ink opacity-100 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <svg aria-hidden className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 11 11 5M6 5h5v5" />
          </svg>
        </span>
      )}
    </div>
  );
  const details = (
    <>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <p className="text-2xl font-semibold tracking-[-0.02em] text-ink">{project.title}</p>
        {project.category ? (
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.08em] text-muted">{project.category}</p>
        ) : null}
      </div>
      {showDescription && project.description ? (
        <p className="mt-2 line-clamp-3 max-w-xl text-[15px] leading-relaxed text-muted">{project.description}</p>
      ) : null}
    </>
  );

  if (playsInline) {
    return (
      <div className="group block">
        {media}
        {details}
      </div>
    );
  }
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group block"
    >
      {media}
      {details}
    </Link>
  );
}

/**
 * Projects in two staggered columns on wider screens. The cards stay in reading order (left, right, left…)
 * and the right-hand ones are shifted down, so the playlist order holds on phones too, where it's one column.
 */
export function ProjectGrid({
  projects,
  showDescription = false,
  className = "",
}: {
  projects: ProjectCardData[];
  showDescription?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:gap-x-16 ${
        projects.length % 2 === 0 ? "md:pb-40" : ""
      } ${className}`}
    >
      {projects.map((project, index) => (
        <div key={project._id} className={index % 2 === 1 ? "md:translate-y-40" : undefined}>
          <Reveal>
            <ProjectCard project={project} showDescription={showDescription} />
          </Reveal>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Blog posts                                                           */
/* ------------------------------------------------------------------ */

export type PostCardData = {
  _id: string;
  title: string | null;
  slug: string | null;
  excerpt: string | null;
  author?: string | null;
  publishedAt: string | null;
  imageUrl: string | null;
  characters: number | null;
};

/** GROQ projection for PostCardData. */
export const postCardProjection = `_id, title, "slug": slug.current, excerpt, author, publishedAt,
  "imageUrl": mainImage.asset->url,
  "characters": length(pt::text(body))`;

export const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

export function readMinutes(characters: number | null) {
  // ~5 characters a word, ~200 words a minute.
  return Math.max(1, Math.round((characters ?? 0) / 1000));
}

export function PostMeta({ post, className = "" }: { post: PostCardData; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.08em] ${className}`}>
      {post.publishedAt ? <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time> : null}
      <span className="flex items-center gap-1.5">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
        {readMinutes(post.characters)} min read
      </span>
      {post.author ? <span>{post.author}</span> : null}
    </div>
  );
}

export function PostCard({ post }: { post: PostCardData }) {
  return (
    <Link
      href={post.slug ? `/blog/${cleanSlug(post.slug)}` : "/blog"}
      className="group flex h-full flex-col rounded-2xl bg-white p-4 transition-colors hover:bg-paper-raised sm:p-5"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-paper-raised">
        {post.imageUrl ? (
          <img
            src={`${post.imageUrl}?w=900&auto=format`}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : null}
      </div>
      <PostMeta post={{ ...post, author: null }} className="mt-5 text-muted" />
      <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">{post.title}</h3>
      {post.excerpt ? <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{post.excerpt}</p> : null}
    </Link>
  );
}

/** The newest post, shown wide at the top of the blog. */
export function FeaturedPostCard({ post, label }: { post: PostCardData; label: string }) {
  return (
    <Link
      href={post.slug ? `/blog/${cleanSlug(post.slug)}` : "/blog"}
      className="group grid overflow-hidden rounded-2xl bg-white p-4 transition-colors hover:bg-paper-raised sm:p-5 lg:grid-cols-2 lg:gap-10"
    >
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-paper-raised">
        {post.imageUrl ? (
          <img
            src={`${post.imageUrl}?w=1400&auto=format`}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className="flex flex-col justify-center py-6 lg:py-8 lg:pr-6">
        <span className="w-fit rounded-md bg-accent-primary px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
          {label}
        </span>
        <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl">{post.title}</h2>
        {post.excerpt ? <p className="mt-4 line-clamp-3 text-base leading-relaxed text-muted">{post.excerpt}</p> : null}
        <PostMeta post={post} className="mt-6 text-muted" />
      </div>
    </Link>
  );
}
