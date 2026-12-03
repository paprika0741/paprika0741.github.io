'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Publication } from '@/types/publication';

interface SelectedPublicationsProps {
    publications: Publication[];
    title?: string;
    enableOnePageMode?: boolean;
}

export default function SelectedPublications({ publications, title = 'Selected Publications', enableOnePageMode = false }: SelectedPublicationsProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
        >
            <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-serif font-bold text-primary">{title}</h2>
                    <Link
                        href={enableOnePageMode ? "/#publications" : "/publications"}
                        prefetch={true}
                        className="text-accent hover:text-accent-dark text-sm font-medium transition-all duration-200 rounded hover:bg-accent/10 hover:shadow-sm"
                    >
                        View All →
                    </Link>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-500">
                    * indicates equal contribution
                </p>
            </div>
            <div className="space-y-4">
                {publications.map((pub, index) => (
                    <Link
                        key={pub.id}
                        href={`${enableOnePageMode ? '/' : '/publications'}#pub-${pub.id}`}
                        prefetch={true}
                        className="block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        title="View in Publications"
                    >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 * index }}
                        className="group cursor-pointer bg-neutral-50 dark:bg-neutral-800 p-4 rounded-lg shadow-sm border border-neutral-200 dark:border-[rgba(148,163,184,0.24)] hover:shadow-lg hover:border-accent/60 transition-all duration-200 hover:scale-[1.02]"
                    >
                        <h3 className="font-semibold text-primary group-hover:text-accent transition-colors mb-2 leading-tight">
                            {pub.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-1">
                            {pub.authors.map((author, idx) => (
                                <span key={idx}>
                                    <span className={`${author.isHighlighted ? 'font-semibold text-accent' : ''}`}>
                                        {author.name}
                                    </span>
                                    {author.isCoAuthor && (
                                        <sup className={`ml-0 ${author.isHighlighted ? 'text-accent' : 'text-neutral-600 dark:text-neutral-500'}`}>*</sup>
                                    )}
                                    {author.isCorresponding && (
                                        <sup className={`ml-0 ${author.isHighlighted ? 'text-accent' : 'text-neutral-600 dark:text-neutral-500'}`}>†</sup>
                                    )}
                                    {idx < pub.authors.length - 1 && ', '}
                                </span>
                            ))}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-500 mb-2">
                            {pub.journal || pub.conference} {pub.year}
                        </p>
                        {pub.description && (
                            <p className="text-sm text-neutral-500 dark:text-neutral-500 line-clamp-2">
                                {pub.description}
                            </p>
                        )}
                    </motion.div>
                    </Link>
                ))}
            </div>
        </motion.section>
    );
}
