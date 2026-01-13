import useFetch from "./useFetch";
import Loading from "./Loading";
import BlogCard from "./BlogCard";

const postsURL = "http://localhost:3000/posts";

const Blogs = () => {
  const { data: posts, isPending, error } = useFetch(postsURL);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Latest Stories</h2>
        <p className="mt-2 text-lg text-gray-500">Explore thoughts, tutorials, and insights from our community.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts &&
          posts.map((post) => {
            return <BlogCard key={post.id} post={post} />;
          })}
      </div>
    </main>
  );
};

export default Blogs;
