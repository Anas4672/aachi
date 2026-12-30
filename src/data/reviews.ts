export interface CustomerReview {
  id: string;
  reviewerName: string;
  reviewerBadge?: string;
  rating: number;
  visitContext?: string;
  relativeDate?: string;
  text: string;
  /** Direct link to original public review if verified and permitted */
  originalReviewUrl?: string;
  /** Identifies whether this came from owner-supplied listing snapshots or verified links */
  verificationNote: string;
}

export interface ReviewsConfig {
  /**
   * Set to true only after the owner confirms permission to display these
   * quotes from their Google listing and verifies any public review link.
   */
  showPublicQuotes: boolean;
  /** Listing snapshot rating summary (from uploaded Google screenshots) */
  listingSummary: {
    averageRating: number;
    totalReviews: number;
    sourceLabel: string;
    snapshotDateNote: string;
  } | null;
  googleReviewLink: string;
  reviews: CustomerReview[];
}

export const reviewsData: ReviewsConfig = {
  showPublicQuotes: true,
  listingSummary: {
    averageRating: 4.1,
    totalReviews: 85,
    sourceLabel: 'Google Maps listing snapshot (supplied for client review)',
    snapshotDateNote:
      'Snapshot captured prior to launch; confirm live rating and direct review link with the owner.',
  },
  googleReviewLink:
    'https://www.google.com/maps/search/?api=1&query=Aachi+Mess+Salem+Main+Rd+Chinnasalem+Tamil+Nadu+606201',
  reviews: [
    {
      id: 'review-loganayaki',
      reviewerName: 'Loganayaki Nalliyappan',
      reviewerBadge: '4 reviews',
      rating: 5,
      visitContext: 'Takeaway · Lunch',
      relativeDate: 'From supplied listing snapshot',
      text: 'Whenever I go there I will order Chicken 65 because it will be awesome and mind blowing, and veg also recommended.',
      verificationNote:
        'Transcribed from user-supplied Google listing screenshot; verify link before final launch.',
    },
    {
      id: 'review-shakti',
      reviewerName: 'Shakti Naidu',
      reviewerBadge: 'Local Guide · 11 reviews',
      rating: 5,
      visitContext: 'Lunch · ₹1–200',
      relativeDate: 'From supplied listing snapshot',
      text: 'Kara khulambu was super, please don’t miss.',
      verificationNote:
        'Transcribed from user-supplied Google listing screenshot; verify link before final launch.',
    },
    {
      id: 'review-sathish',
      reviewerName: 'Sathish R',
      reviewerBadge: '6 reviews',
      rating: 5,
      visitContext: 'Dinner',
      relativeDate: 'From supplied listing snapshot',
      text: 'My favorite spot in Chinnasalem for non-veg lovers, must try.',
      verificationNote:
        'Transcribed from user-supplied Google listing screenshot; verify link before final launch.',
    },
    {
      id: 'review-arun',
      reviewerName: 'Arun Kumar',
      reviewerBadge: 'Local Guide · 329 reviews',
      rating: 4,
      visitContext: 'Breakfast & Night',
      relativeDate: 'From supplied listing snapshot',
      text: 'Whenever we go to Chinnasalem we hang out at this place for soft parotta with mutton gravy and omelette, and even at night fried rice was good.',
      verificationNote:
        'Transcribed from user-supplied Google listing screenshot; verify link before final launch.',
    },
  ],
};
