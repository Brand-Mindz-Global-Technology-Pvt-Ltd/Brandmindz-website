import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { blogImageUrl, getBlogBySlug } from "@/lib/blogs";
import BlogArticleView from "@/components/blog/BlogArticleView";
import "@/style/blog-article.css";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(decodeURIComponent(slug));
  if (!post) return { title: "Blog post not found | Brand Mindz Global" };
  const image = blogImageUrl(post);
  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.short_description || undefined,
    alternates: {
      canonical: `https://www.brandmindz.com/blog/${encodeURIComponent(
        post.slug?.trim() || String(post.blog_id)
      )}`,
    },
    openGraph: {
      type: "article",
      title: post.meta_title || post.title,
      description: post.meta_description || post.short_description || undefined,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogBySlug(decodeURIComponent(slug));
  if (!post) notFound();

  return (
    <>
      <Header />
      <BlogArticleView post={post} />
      <Footer />
    </>
  );
}
