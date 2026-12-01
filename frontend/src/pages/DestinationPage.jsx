import { useState, useMemo, useEffect, useCallback } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import {
    ChevronLeft,
    Star,
    Clock,
    MapPin,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Phone,
    MessageCircle,
    ShieldCheck,
    Users,
    Loader2,
    BadgeCheck,
    Pencil,
    Trash2
} from 'lucide-react'
import { useDestinations } from '../lib/useDestinations'
import {
    getGallery,
    getItinerary,
    getInclusions,
    getExclusions
} from '../data/detailcontent'
import DestinationCard from '../components/DestinationCard'
import ReviewForm from '../components/ReviewForm'
import { reviewApi } from '../lib/api'
import { CONTACT } from '../data/destinations'

export default function DestinationPage({ onEnquire, user, token, onRequireAuth }) {
    const { categoryKey, slug } = useParams()
    const { categories, loading, error } = useDestinations()
    const category = categories[categoryKey]
    const item = category?.items.find((i) => i.slug === slug)

    const gallery = useMemo(() => (item ? getGallery(item) : []), [item])
    const itinerary = useMemo(() => (item ? getItinerary(item) : []), [item])
    const inclusions = useMemo(() => (category ? getInclusions(category.key, item?.slug) : []), [category, item])
    const exclusions = useMemo(() => (category ? getExclusions(category.key, item?.slug) : []), [category, item])

    const [activeImage, setActiveImage] = useState(0)

    // ---------- Real, user-submitted reviews ----------
    const [realReviews, setRealReviews] = useState([])
    const [reviewStats, setReviewStats] = useState({ average: null, count: 0 })
    const [reviewsLoading, setReviewsLoading] = useState(true)
    const [showReviewForm, setShowReviewForm] = useState(false)
    const [editingReview, setEditingReview] = useState(false)
    const [deletingReview, setDeletingReview] = useState(false)

    const loadReviews = useCallback(async () => {
        if (!item) return
        setReviewsLoading(true)
        try {
            const res = await reviewApi.list(item.slug)
            setRealReviews(res.data.reviews)
            setReviewStats(res.data.stats)
        } catch {
            // Non-fatal — the page still works without reviews.
        } finally {
            setReviewsLoading(false)
        }
    }, [item])

    useEffect(() => {
        loadReviews()
    }, [loadReviews])

    const myReview = user ? realReviews.find((r) => String(r.user) === String(user._id)) : null

    // Only real, user-submitted reviews are shown (no seeded/demo reviews).
    const displayedReviews = realReviews
    const hasReviews = reviewStats.count > 0
    const reviewAvg = reviewStats.average
    const reviewCount = reviewStats.count

    const handleSubmitReview = async ({ rating, comment }) => {
        const res = await reviewApi.create(item.slug, { rating, comment }, token)
        setRealReviews((prev) => [res.data.review, ...prev])
        setReviewStats(res.data.stats)
        setShowReviewForm(false)
    }

    const handleUpdateReview = async ({ rating, comment }) => {
        const res = await reviewApi.update(item.slug, myReview._id, { rating, comment }, token)
        setRealReviews((prev) => prev.map((r) => (r._id === myReview._id ? res.data.review : r)))
        setReviewStats(res.data.stats)
        setEditingReview(false)
    }

    const handleDeleteReview = async () => {
        if (!window.confirm('Delete your review?')) return
        setDeletingReview(true)
        try {
            const res = await reviewApi.remove(item.slug, myReview._id, token)
            setRealReviews((prev) => prev.filter((r) => r._id !== myReview._id))
            setReviewStats(res.data.stats)
        } catch (err) {
            alert(err.message || 'Failed to delete review.')
        } finally {
            setDeletingReview(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center gap-2 text-ink-soft text-sm">
                <Loader2 size={16} className="animate-spin" /> Loading destination…
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center text-red-600 text-sm px-6 text-center">
                {error}
            </div>
        )
    }

    if (!category || !item) return <Navigate to="/" replace />

    const similar = category.items.filter((i) => i.slug !== item.slug).slice(0, 3)

    return (
        <div>
            {/* Breadcrumb */}
            <div className="bg-[#040809] text-white py-6">
                <div className="section-container flex items-center gap-2 text-sm flex-wrap">
                    <Link to="/" className="inline-flex items-center gap-1.5 text-white/70 hover:text-white">
                        <ChevronLeft size={16} /> Home
                    </Link>
                    <span className="text-white/40">/</span>
                    <Link to={`/category/${category.key}`} className="text-white/70 hover:text-white">
                        {category.label}
                    </Link>
                    <span className="text-white/40">/</span>
                    <span className="text-[#040809]">{item.name}</span>
                </div>
            </div>

            <div className="section-container py-10 md:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
                    {/* ---------- Main column ---------- */}
                    <div>
                        {/* Gallery */}
                        <div>
                            <div className="rounded-card overflow-hidden bg-[#84A095]/50 h-[280px] sm:h-[380px] md:h-[440px] mb-3">
                                <img
                                    src={gallery[activeImage]}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {gallery.length > 1 && (
                                <div className="grid grid-cols-5 gap-3">
                                    {gallery.map((src, i) => (
                                        <button
                                            key={src + i}
                                            onClick={() => setActiveImage(i)}
                                            className={`h-[64px] sm:h-[80px] rounded-md overflow-hidden border-2 transition-all ${i === activeImage ? 'border-[#040809]' : 'border-transparent opacity-80 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={src} alt={`${item.name} ${i + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Title block */}
                        <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <span className="eyebrow">{category.label}</span>
                                <h1 className="font-display font-semibold text-3xl md:text-[2.6rem] mt-2 leading-tight">
                                    {item.name}
                                </h1>
                                <div className="flex items-center flex-wrap gap-4 mt-3 text-sm text-ink-soft">
                                    {hasReviews && (
                                        <span className="flex items-center gap-1.5">
                                            <Star size={14} className="fill-[#4E3924] stroke-[#4E3924]" />
                                            <b className="text-[#040809]">{reviewAvg}</b> ({reviewCount} reviews)
                                        </span>
                                    )}
                                    <span className="flex items-center gap-1.5">
                                        <Clock size={14} /> {item.duration}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={14} /> India
                                    </span>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="text-xs uppercase tracking-wide text-ink-soft">Starting from</span>
                                {item.originalPrice && (
                                    <div className="flex items-center justify-end gap-2 mt-0.5">
                                        <span className="text-xs line-through text-ink-soft/70">{item.originalPrice}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-wide bg-red-500 text-white px-2 py-0.5 rounded-full">
                                            Sale
                                        </span>
                                    </div>
                                )}
                                <div className="font-display text-3xl font-bold text-[#040809]">
                                    {item.price}
                                    <span className="ml-1 font-sans text-xs font-normal text-ink-soft">/person</span>
                                </div>
                            </div>
                        </div>

                        {/* Overview */}
                        <section className="mt-10">
                            <h2 className="font-display text-2xl font-semibold mb-3">Overview</h2>
                            <p className="text-[15px] text-ink-soft leading-relaxed">{item.description}</p>
                        </section>

                        {/* Highlights */}
                        {item.highlights?.length > 0 && (
                            <section className="mt-9">
                                <h2 className="font-display text-2xl font-semibold mb-4">Trip Highlights</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {item.highlights.map((h) => (
                                        <div
                                            key={h}
                                            className="flex items-start gap-2.5 bg-paper border border-line rounded-md px-4 py-3 text-[13.5px]"
                                        >
                                            <CheckCircle2 size={16} className="stroke-[#040809] flex-none mt-0.5" />
                                            {h}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Itinerary */}
                        <section className="mt-10">
                            <h2 className="font-display text-2xl font-semibold mb-4">Itinerary</h2>
                            <div className="space-y-4">
                                {itinerary.map((day) => (
                                    <div key={day.day} className="flex gap-4 bg-paper border border-line rounded-card p-5">
                                        <div className="flex-none w-11 h-11 rounded-full bg-[#040809] text-white flex items-center justify-center font-display font-bold">
                                            {day.day}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-[15px] mb-1">
                                                Day {day.day}: {day.title}
                                            </h3>
                                            {day.text && (
                                                <p className="text-[13.5px] text-ink-soft leading-relaxed">{day.text}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Inclusions / Exclusions */}
                        <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                                <h2 className="font-display text-xl font-semibold mb-3">Inclusions</h2>
                                <ul className="space-y-2.5">
                                    {inclusions.map((inc) => (
                                        <li key={inc} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
                                            <CheckCircle2 size={15} className="stroke-[#040809] flex-none mt-0.5" />
                                            {inc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h2 className="font-display text-xl font-semibold mb-3">Exclusions</h2>
                                <ul className="space-y-2.5">
                                    {exclusions.map((exc) => (
                                        <li key={exc} className="flex items-start gap-2.5 text-[13.5px] text-ink-soft">
                                            <XCircle size={15} className="stroke-[#26484D] flex-none mt-0.5" />
                                            {exc}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        {/* Package details notice */}
                        <section className="mt-10 bg-paper border border-line rounded-card p-5 sm:p-6">
                            <h2 className="font-display text-xl font-semibold mb-2">Final Package Details</h2>
                            <p className="text-[13.5px] text-ink-soft leading-relaxed">
                                Website package details are for destination exploration only and are not final.
                                Connect with <b className="text-[#040809]">Trip Signature</b> for complete package
                                details, final pricing, inclusions, exclusions, and a confirmed itinerary.
                            </p>
                            <p className="text-[13.5px] font-medium mt-4 mb-3">
                                Call or message us: {CONTACT.phone}
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <a href={CONTACT.phoneHref} className="btn btn-ghost">
                                    <Phone size={14} /> Call Us
                                </a>
                                <a
                                    href={CONTACT.whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-ghost"
                                >
                                    <MessageCircle size={14} /> Message Us
                                </a>
                            </div>
                        </section>

                        {/* Reviews */}
                        <section className="mt-10">
                            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                                <h2 className="font-display text-2xl font-semibold">Traveller Reviews</h2>
                                {hasReviews && (
                                    <span className="flex items-center gap-1.5 text-sm">
                                        <Star size={16} className="fill-[#4E3924] stroke-[#4E3924]" />
                                        <b>{reviewAvg}</b>
                                        <span className="text-ink-soft">/ 5</span>
                                    </span>
                                )}
                            </div>

                            {/* Write / edit / delete your own review */}
                            <div className="mb-6">
                                {!user ? (
                                    <button
                                        onClick={() => onRequireAuth?.()}
                                        className="btn btn-ghost"
                                    >
                                        Log in to write a review
                                    </button>
                                ) : myReview && !editingReview ? (
                                    <div className="bg-paper border border-line rounded-card p-5">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs uppercase tracking-wide text-ink-soft font-semibold">
                                                Your Review
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => setEditingReview(true)}
                                                    aria-label="Edit your review"
                                                    className="text-ink-soft hover:text-[#040809] transition-colors"
                                                >
                                                    <Pencil size={14} />
                                                </button>
                                                <button
                                                    onClick={handleDeleteReview}
                                                    disabled={deletingReview}
                                                    aria-label="Delete your review"
                                                    className="text-ink-soft hover:text-red-600 transition-colors disabled:opacity-50"
                                                >
                                                    {deletingReview ? (
                                                        <Loader2 size={14} className="animate-spin" />
                                                    ) : (
                                                        <Trash2 size={14} />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 mb-2">
                                            {[1, 2, 3, 4, 5].map((n) => (
                                                <Star
                                                    key={n}
                                                    size={14}
                                                    className={
                                                        n <= myReview.rating
                                                            ? 'fill-[#4E3924] stroke-[#4E3924]'
                                                            : 'fill-transparent stroke-ink-soft'
                                                    }
                                                />
                                            ))}
                                        </div>
                                        <p className="text-[13.5px] text-ink-soft leading-relaxed">{myReview.comment}</p>
                                    </div>
                                ) : editingReview ? (
                                    <ReviewForm
                                        initialRating={myReview.rating}
                                        initialComment={myReview.comment}
                                        submitLabel="Save Changes"
                                        onSubmit={handleUpdateReview}
                                        onCancel={() => setEditingReview(false)}
                                    />
                                ) : showReviewForm ? (
                                    <ReviewForm
                                        onSubmit={handleSubmitReview}
                                        onCancel={() => setShowReviewForm(false)}
                                    />
                                ) : (
                                    <button onClick={() => setShowReviewForm(true)} className="btn btn-primary">
                                        Write a Review
                                    </button>
                                )}
                            </div>

                            {reviewsLoading ? (
                                <div className="flex items-center gap-2 text-ink-soft text-sm py-6">
                                    <Loader2 size={15} className="animate-spin" /> Loading reviews…
                                </div>
                            ) : displayedReviews.length === 0 ? (
                                <p className="text-sm text-ink-soft py-2">No reviews yet. Be the first to share your experience.</p>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    {displayedReviews.map((r) => (
                                        <div key={r.id || r._id} className="bg-paper border border-line rounded-card p-6 relative">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-[38px] h-[38px] rounded-full bg-[#84A095] flex items-center justify-center font-display font-bold text-[#040809] border border-[#84A095]">
                                                    {r.name.charAt(0)}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-1.5">
                                                        <b className="block text-[13.5px] truncate">{r.name}</b>
                                                        {r.verifiedTraveller && (
                                                            <span title="Booked with us">
                                                                <BadgeCheck size={13} className="text-[#26484D] flex-none" />
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="text-xs text-ink-soft">
                                                        {r.date || new Date(r.createdAt).toLocaleDateString('en-IN', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                                <span className="ml-auto flex items-center gap-1 text-xs font-semibold flex-none">
                                                    <Star size={12} className="fill-[#4E3924] stroke-[#4E3924]" />
                                                    {r.rating}
                                                </span>
                                            </div>
                                            <p className="text-[13.5px] text-ink-soft leading-relaxed italic">
                                                {r.quote || r.comment}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    {/* ---------- Sidebar ---------- */}
                    <aside className="lg:sticky lg:top-6 h-fit space-y-5">
                        <div className="bg-paper border border-line rounded-card p-6 shadow-signature">
                            <span className="text-xs uppercase tracking-wide text-ink-soft">Starting from</span>
                            {item.originalPrice && (
                                <div className="flex items-center gap-2 mt-1 mb-0.5">
                                    <span className="text-sm line-through text-ink-soft/70">{item.originalPrice}</span>
                                    <span className="text-[10px] font-bold uppercase tracking-wide bg-red-500 text-white px-2 py-0.5 rounded-full">
                                        Sale
                                    </span>
                                </div>
                            )}
                            <div className="font-display text-3xl font-bold text-[#040809] mb-1">
                                {item.price}
                                <span className="ml-1 font-sans text-xs font-normal text-ink-soft">/person</span>
                            </div>
                            <span className="text-xs text-ink-soft">+ applicable taxes extra</span>

                            <div className="mt-5 space-y-2.5 text-[13.5px] text-ink-soft">
                                <div className="flex items-center gap-2.5">
                                    <Clock size={15} /> {item.duration}
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Users size={15} /> Solo, couples & groups
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <ShieldCheck size={15} className="stroke-[#040809]" /> Verified, trusted planning
                                </div>
                            </div>

                            <button
                                onClick={() => onEnquire?.(item.name)}
                                className="btn btn-primary w-full mt-6"
                            >
                                Enquire Now
                            </button>
                            <a href={CONTACT.phoneHref} className="btn btn-ghost w-full mt-3">
                                <Phone size={14} /> {CONTACT.phone}
                            </a>
                        </div>

                        <div className="bg-[#040809] text-white rounded-card p-6">
                            <h3 className="font-display text-lg font-semibold mb-2">Need help deciding?</h3>
                            <p className="text-white/75 text-[13px] leading-relaxed mb-4">
                                Talk to a travel curator about {item.name} — no obligation, just honest advice.
                            </p>
                            <button
                                onClick={() => onEnquire?.(item.name)}
                                className="btn bg-[#F8F0CA] text-[#040809] hover:bg-white w-full border-none"
                            >
                                Request a Callback
                            </button>
                        </div>
                    </aside>
                </div>

                {/* ---------- Similar trips ---------- */}
                {similar.length > 0 && (
                    <section className="mt-16">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-display text-2xl font-semibold">More in {category.label}</h2>
                            <Link
                                to={`/category/${category.key}`}
                                className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-[#040809] hover:text-[#4E3924]"
                            >
                                View All <ChevronRight size={14} />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {similar.map((s) => (
                                <DestinationCard key={s.slug} item={s} categoryKey={category.key} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    )
}