import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import PageWrapper from "../components/ui/PageWrapper";
import { articles } from "../data/articles";

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <PageWrapper className="pt-28 pb-20 bg-terminal">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-2xl font-bold text-brightText mb-4">
            Article not found
          </h1>
          <Link
            to="/articles"
            className="text-neonGreen hover:text-neonBlue transition-colors"
          >
            Back to articles
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="pt-28 pb-20 bg-terminal">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 text-sm text-dimText hover:text-neonGreen transition-colors mb-8"
        >
          <FiArrowLeft size={16} /> Back to articles
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm text-neonGreen font-mono font-medium mb-2">
            {article.date}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-brightText mb-4">
            {article.title}
          </h1>
          {article.sourceUrl && (
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-dimText hover:text-neonGreen transition-colors mb-8"
            >
              View original <FiExternalLink size={12} />
            </a>
          )}
        </motion.div>

        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert max-w-none prose-headings:text-brightText prose-a:text-neonGreen prose-p:text-dimText prose-strong:text-brightText"
        >
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </motion.article>
      </div>
    </PageWrapper>
  );
}
