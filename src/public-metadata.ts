import historicalScope from "../LICENSE-SCOPE.json" with { type: "json" };
import historicalProvenance from "../provenance.json" with { type: "json" };
import playback from "../playback-receipts.json" with { type: "json" };

/** Keep the reviewed baseline intact and add the new, separately authored artwork. */
export const scope = {
  ...historicalScope,
  artwork: {
    ...historicalScope.artwork,
    assets: [...historicalScope.artwork.assets, ...playback.assets],
    latestVisualReview: playback.visualReview,
    candidateCount: historicalScope.artwork.candidateCount +
      playback.assets.length,
    selectedCount: historicalScope.artwork.selectedCount +
      playback.assets.length,
  },
};

export const provenance = {
  ...historicalProvenance,
  initialCount: historicalProvenance.initialCount + playback.origins.length,
  selectedCount: historicalProvenance.selectedCount + playback.origins.length,
  sources: [...historicalProvenance.sources, ...playback.sources],
  icons: [...historicalProvenance.icons, ...playback.origins],
};

export const artworkVisualReviews = new Set([
  historicalScope.artwork.visualReview,
  playback.visualReview,
]);
