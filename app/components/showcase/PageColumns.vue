<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic columns layout">
      <UPageColumns class="w-full">
        <UPageCard
          icon="i-material-symbols-bolt-outline"
          title="Event Ingestion"
          description="High-throughput pipeline receives agent events, applies schema validation, and fans out to downstream consumers in real time."
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-route-outline"
          title="Runtime Routing"
          description="Intelligent dispatcher resolves the optimal runtime target for each job based on capability tags and current load."
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-timer-outline"
          title="Lease Management"
          description="Distributed lease engine issues and renews time-boxed execution grants, preventing duplicate job processing across nodes."
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-monitor-heart-outline"
          title="Health Probing"
          description="Continuous liveness and readiness checks surface unhealthy agents before the scheduler commits a job to them."
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-key-outline"
          title="Session Auth"
          description="Short-lived signed tokens authenticate each session, scoped to a single job context with automatic revocation on completion."
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-analytics-outline"
          title="Trace Aggregation"
          description="Distributed spans from all runtime nodes are collected, correlated by trace ID, and stored for replay and inspection."
          variant="outline"
        />
      </UPageColumns>
    </GallerySection>

    <GallerySection title="Mixed content — cards + features">
      <UPageColumns class="w-full">
        <UPageCard
          icon="i-material-symbols-rocket-launch-outline"
          title="Job Dispatch"
          description="Submit a structured job payload and receive an execution handle within a single round-trip."
          highlight
          highlight-color="primary"
          variant="outline"
        />
        <UPageFeature
          icon="i-material-symbols-check-circle-outline"
          title="Idempotent submissions"
          description="Duplicate job IDs are deduplicated at the gateway — safe to retry without side effects."
          orientation="horizontal"
        />
        <UPageFeature
          icon="i-material-symbols-swap-horiz"
          title="Bidirectional streaming"
          description="Agents push incremental output back over the same session channel for low-latency consumers."
          orientation="horizontal"
        />
        <UPageCard
          icon="i-material-symbols-security-outline"
          title="Policy Enforcement"
          description="Inline policy engine evaluates every job against tenant rules before the runtime ever sees the payload."
          highlight
          highlight-color="secondary"
          variant="outline"
        />
        <UPageFeature
          icon="i-material-symbols-schedule-outline"
          title="Deferred execution"
          description="Schedule jobs with a not-before timestamp; the scheduler holds them until the window opens."
          orientation="horizontal"
        />
        <UPageFeature
          icon="i-material-symbols-layers-outline"
          title="Priority queuing"
          description="Priority bands let critical runtime jobs preempt lower-priority background workloads."
          orientation="horizontal"
        />
      </UPageColumns>
    </GallerySection>

    <GallerySection title="Highlighted cards">
      <UPageColumns class="w-full">
        <UPageCard
          icon="i-material-symbols-data-object"
          title="Structured Traces"
          description="Every agent action emits an OpenTelemetry span. Traces are queryable by session, job, or custom tag."
          highlight
          highlight-color="success"
          spotlight
          spotlight-color="success"
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-warning-outline"
          title="Fault Isolation"
          description="Runtime sandboxes contain failures to a single job — crashes never propagate to sibling sessions."
          highlight
          highlight-color="warning"
          spotlight
          spotlight-color="warning"
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-error-outline"
          title="Dead-letter Queue"
          description="Jobs that exhaust retries are moved to the DLQ with full diagnostic context attached for operator review."
          highlight
          highlight-color="error"
          spotlight
          spotlight-color="error"
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-info-outline"
          title="Audit Logging"
          description="Immutable audit trail captures every control-plane mutation with principal identity and timestamp."
          highlight
          highlight-color="info"
          spotlight
          spotlight-color="info"
          variant="outline"
        />
      </UPageColumns>
    </GallerySection>
  </div>
</template>
