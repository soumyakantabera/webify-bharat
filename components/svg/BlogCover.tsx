import { Badge } from "@/components/site/glass";
import { Photo } from "@/components/site/Photo";
import { publishedPosts, type Post } from "@/lib/posts";
import { getCategory } from "@/lib/blog-categories";
import { topicPhoto } from "@/lib/photos";
import { iconHue } from "@/lib/section-icons";

/** Blog cover: the topic's photo with its icon on a glass badge. */
export function BlogCover({ post, className }: { post: Post; className?: string }) {
  const cat = getCategory(post.category);
  const place = publishedPosts.filter((p) => p.category === post.category).findIndex((p) => p.slug === post.slug);
  return (
    <span className={`blog-cover${className ? ` ${className}` : ""}`}>
      <Photo id={topicPhoto(cat.slug, place)} alt="" sizes="(min-width: 900px) 420px, 100vw" />
      <Badge icon={cat.icons[0]} hue={iconHue(cat.icons[0])} size="lg" />
    </span>
  );
}
