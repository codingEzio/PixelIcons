import scope from "../LICENSE-SCOPE.json" with { type: "json" };
import provenance from "../provenance.json" with { type: "json" };

export { provenance, scope };
export const artworkVisualReviews = new Set([scope.artwork.visualReview]);
