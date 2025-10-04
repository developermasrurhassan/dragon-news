import { useState, useEffect } from 'react';

const NewsCart = ({ singleNews }) => {
    const {
        title,
        image_url,
        author,
        details,
        rating,
        total_view,
        published_date,
        others_info,
        category_id
    } = singleNews;

    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100) + 10);
    const [timeAgo, setTimeAgo] = useState('');

    // Dynamic time ago calculation
    useEffect(() => {
        const calculateTimeAgo = () => {
            const published = new Date(published_date);
            const now = new Date();
            const diffInHours = Math.floor((now - published) / (1000 * 60 * 60));

            if (diffInHours < 1) return 'Just now';
            if (diffInHours < 24) return `${diffInHours}h ago`;
            if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
            return published.toLocaleDateString();
        };

        setTimeAgo(calculateTimeAgo());
        const interval = setInterval(() => {
            setTimeAgo(calculateTimeAgo());
        }, 60000); // Update every minute

        return () => clearInterval(interval);
    }, [published_date]);

    const handleLike = () => {
        setIsLiked(!isLiked);
        setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
    };

    const handleBookmark = () => {
        setIsBookmarked(!isBookmarked);
        // You can add toast notification here
    };

    const getCategoryColor = (category_id) => {
        const colors = {
            '01': 'bg-blue-500',
            '02': 'bg-green-500',
            '03': 'bg-purple-500',
            '04': 'bg-orange-500',
            '05': 'bg-red-500',
        };
        return colors[category_id] || 'bg-gray-500';
    };

    return (
        <div className="card card-compact bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group">
            {/* Image Section with Overlay */}
            <figure className="relative overflow-hidden">
                <img
                    src={image_url}
                    alt={title}
                    className="w-full h-[50vh] object-cover  group-hover:scale-105 transition-transform duration-500"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Category Badge */}
                <div className={`absolute top-3 left-3 ${getCategoryColor(category_id)} text-white px-2 py-1 rounded-full text-xs font-bold`}>
                    Category {category_id}
                </div>

                {/* Action Buttons Overlay */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                        onClick={handleBookmark}
                        className={`btn btn-circle btn-sm ${isBookmarked ? 'btn-primary' : 'btn-glass text-white'}`}
                    >
                        {isBookmarked ? '✓' : '📑'}
                    </button>
                    <button className="btn btn-circle btn-sm btn-glass text-white">
                        ↻
                    </button>
                </div>

                {/* Trending Badge */}
                {others_info?.is_trending && (
                    <div className="absolute bottom-3 left-3 animate-pulse">
                        <span className="badge badge-accent badge-lg font-bold glass">
                            🔥 Trending
                        </span>
                    </div>
                )}

                {/* Today's Pick Badge */}
                {others_info?.is_todays_pick && (
                    <div className="absolute bottom-3 right-3">
                        <span className="badge badge-primary badge-lg font-bold glass">
                            ⭐ Today's Pick
                        </span>
                    </div>
                )}
            </figure>

            {/* Card Body */}
            <div className="card-body">
                {/* Title with Read Time */}
                <div className="flex justify-between items-start mb-2">
                    <h2 className="card-title text-lg font-bold line-clamp-2 hover:text-blue-600 transition-colors flex-1">
                        {title}
                    </h2>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {Math.ceil(details.length / 200)} min read
                    </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {details}
                </p>

                {/* Author and Date Section */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="avatar online">
                        <div className="w-12 rounded-full ring-2 ring-primary ring-offset-2">
                            <img src={author.img} alt={author.name} />
                        </div>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-semibold text-sm">{author.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span>📅 {timeAgo}</span>
                            <span>•</span>
                            <span>👁️ {total_view} views</span>
                        </div>
                    </div>
                </div>

                {/* Interactive Stats Section */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    {/* Rating with Animation */}
                    <div className="flex items-center gap-2">
                        <div className="rating rating-sm">
                            {[...Array(5)].map((_, i) => (
                                <input
                                    key={i}
                                    type="radio"
                                    name={`rating-${singleNews._id}`}
                                    className="mask mask-star-2 bg-orange-400"
                                    checked={i < Math.floor(rating.number)}
                                    readOnly
                                />
                            ))}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-gray-700">
                                {rating.number}
                            </span>
                            <span className="text-xs text-gray-500">
                                {rating.badge}
                            </span>
                        </div>
                    </div>

                    {/* Like and Share Buttons */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleLike}
                            className={`flex items-center gap-1 transition-all duration-200 ${isLiked ? 'text-red-500 scale-110' : 'text-gray-500 hover:text-red-500'
                                }`}
                        >
                            <svg className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span className="text-sm">{likeCount}</span>
                        </button>

                        <div className="dropdown dropdown-end">
                            <label tabIndex={0} className="btn btn-ghost btn-circle btn-sm">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                </svg>
                            </label>
                            <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                                <li><a>Copy Link</a></li>
                                <li><a>Share on Twitter</a></li>
                                <li><a>Share on Facebook</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Progress Bar for Reading */}
                <div className="w-full bg-gray-200 rounded-full h-1 mt-3">
                    <div
                        className="bg-blue-500 h-1 rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min((total_view / 1000) * 100, 100)}%` }}
                    ></div>
                </div>

                {/* Action Button */}
                <div className="card-actions justify-between items-center mt-4">
                    <div className="text-xs text-gray-500">
                        Popularity: {Math.min(Math.floor((total_view / 1000) * 100), 100)}%
                    </div>
                    <button className="btn btn-primary btn-sm gap-2">
                        Read Full Story
                        <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NewsCart;