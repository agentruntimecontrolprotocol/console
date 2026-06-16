<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default">
      <UChatShimmer text="Analyzing agent runtime trace…" />
    </GallerySection>

    <GallerySection title="Durations">
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">1 s</span>
          <UChatShimmer text="Dispatching job to runtime pool…" :duration="1" />
        </div>
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">2 s (default)</span>
          <UChatShimmer text="Acquiring session lease…" :duration="2" />
        </div>
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">4 s</span>
          <UChatShimmer text="Streaming event log from agent…" :duration="4" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Spread">
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">spread 1</span>
          <UChatShimmer text="Resolving runtime dependencies…" :spread="1" />
        </div>
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">spread 2</span>
          <UChatShimmer text="Resolving runtime dependencies…" :spread="2" />
        </div>
        <div class="flex items-center gap-3">
          <span class="w-20 text-xs text-muted">spread 4</span>
          <UChatShimmer text="Resolving runtime dependencies…" :spread="4" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — agent thinking indicator">
      <div class="flex flex-col gap-2">
        <UChatShimmer text="Fetching trace for session a1b2c3d4…" />
        <UChatShimmer text="Evaluating 12 pending jobs in the queue…" :duration="2.5" />
        <UChatShimmer text="Generating runtime lease renewal proposal…" :duration="3" :spread="3" />
      </div>
    </GallerySection>
  </div>
</template>
