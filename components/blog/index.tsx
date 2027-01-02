import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/site/Photo";
import { getCategory } from "@/lib/blog-categories";
import { postPhoto, readMinutes, type Post } from "@/lib/posts";

/** A guide: photo, topic, title, one line. `tile` puts the words on the topic's deep colour, for the few we lead with. */
export function BlogCard({ post, tile = false }: { post: Post; tile?: boolean }) {
  const cat = getCategory(post.category);
  return (
    <Link href={`/blog/${post.slug}`} className={tile ? `gtile hue-${cat.hue}` : "gc"}>
      <i><Photo id={postPhoto(post)} alt="" sizes={tile ? "(min-width: 1000px) 300px, 100vw" : "(min-width: 1000px) 400px, (min-width: 620px) 50vw, 100vw"} /></i>
      <span>
        {tile ? <Icon name={cat.icons[0]} size={46} /> : null}
        <small>{cat.name}, {readMinutes(post)} min read</small>
        <strong>{post.title}</strong>
        <em>{post.excerpt}</em>
      </span>
    </Link>
  );
}
