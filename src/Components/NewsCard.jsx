import React from 'react';

const NewsCard = ({ news }) => {
    return (
        <div className="card bg-base-100 shadow-xl w-[95%] mx-auto border-1 border-gray-300">
            {/* Author Header */}
            <div className="flex items-center gap-3 p-4 pb-3 bg-stone-100 ">
                <img
                    src={news.author.img}
                    alt={news.author.name}
                    className="w-12 h-12 rounded-full"
                />
                <div>
                    <h3 className="font-semibold text-gray-900">{news.author.name}</h3>
                    <p className="text-sm text-gray-500">
                        {new Date(news.author.published_date).toISOString().split('T')[0]}
                    </p>
                </div>
                <div className="ml-auto flex gap-2">
                    <button className="btn btn-ghost btn-sm btn-square">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                    </button>
                    <button className="btn btn-ghost btn-sm btn-square">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Title */}
            <div className="px-4 pt-4">
                <h2 className="text-xl font-bold text-gray-900 mb-3">
                    {news.title}
                </h2>
            </div>

            {/* Image */}
            <figure>
                <img
                    src={news.image_url}
                    alt={news.title}
                    className="w-full h-64 object-cover"
                />
            </figure>

            {/* Content */}
            <div className="card-body">
                <p className="text-gray-500 mb-2">
                    {news.details.length > 200
                        ? `${news.details.substring(0, 200)}...`
                        : news.details}
                </p>
                <a href={`/news/${news.id}`} className="text-orange-500 font-semibold hover:underline">
                    Read More
                </a>

                {/* Footer with Rating and Views */}
                <div className="divider my-2"></div>
                <div className="flex items-center justify-between">
                    {/* Star Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <svg
                                    key={i}
                                    xmlns="http://www.w3.org/2000/svg"
                                    className={`h-5 w-5 ${i < Math.floor(news.rating.number)
                                            ? 'fill-orange-500 text-orange-500'
                                            : 'fill-gray-300 text-gray-300'
                                        }`}
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                </svg>
                            ))}
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                            {news.rating.number.toFixed(1)}
                        </span>
                    </div>

                    {/* Views */}
                    <div className="flex items-center gap-1 text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span className="text-sm font-semibold">{news.total_view}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
