import { memo } from "react";

import { PostCard, type PostCardData } from "@/components/blog/post-card";

type PostGridProps = {
  posts: PostCardData[];
  searchQuery?: string;
};

function PostGridComponent({ posts, searchQuery }: PostGridProps) {
  return (
    <section aria-label="Posts">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} searchQuery={searchQuery} />
        ))}
      </div>
    </section>
  );
}

export const PostGrid = memo(PostGridComponent);
