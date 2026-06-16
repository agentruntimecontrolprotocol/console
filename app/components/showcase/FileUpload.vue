<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const colors = ['primary', 'success', 'warning', 'error', 'neutral'] as const

const singleFile = ref<File | null>(null)
const multiFiles = ref<File[] | null>(null)
const gridFiles = ref<File[] | null>(null)
const buttonFile = ref<File | null>(null)
const disabledFile = ref<File | null>(null)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variant — Area (default)">
      <div class="w-full max-w-md">
        <UFileUpload
          v-model="singleFile"
          icon="i-material-symbols-upload-file-outline"
          label="Upload agent trace"
          description="Drag & drop a .jsonl trace file here, or click to browse."
          accept=".jsonl,.json"
        />
      </div>
    </GallerySection>

    <GallerySection title="Variant — Button">
      <div class="flex flex-col gap-3 w-full max-w-md">
        <UFileUpload
          v-model="buttonFile"
          variant="button"
          icon="i-material-symbols-attach-file"
          label="Attach runtime config"
          accept=".yaml,.yml,.json"
        />
      </div>
    </GallerySection>

    <GallerySection title="Multiple files — list layout">
      <div class="w-full max-w-md">
        <UFileUpload
          v-model="multiFiles"
          :multiple="true"
          layout="list"
          icon="i-material-symbols-folder-open-outline"
          label="Upload session bundles"
          description="Select one or more .tar.gz session archives."
          accept=".tar.gz,.tgz"
          color="secondary"
        />
      </div>
    </GallerySection>

    <GallerySection title="Multiple files — grid layout">
      <div class="w-full max-w-md">
        <UFileUpload
          v-model="gridFiles"
          :multiple="true"
          layout="grid"
          icon="i-material-symbols-image-outline"
          label="Upload agent screenshots"
          description="Drop PNG or JPEG screenshots from a runtime session."
          accept="image/png,image/jpeg"
          color="info"
          :file-image="true"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-4 w-full max-w-md">
        <UFileUpload
          v-for="c in colors"
          :key="c"
          :color="c"
          :highlight="true"
          icon="i-material-symbols-cloud-upload-outline"
          :label="`${c} — drop event payload`"
          description="Accepts .json event files."
          accept=".json"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-4 w-full max-w-md">
        <UFileUpload
          v-for="s in sizes"
          :key="s"
          :size="s"
          icon="i-material-symbols-upload-outline"
          :label="`Size ${s}`"
          description="Lease renewal certificate."
          accept=".pem,.crt"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-col gap-4 w-full max-w-md">
        <UFileUpload
          icon="i-material-symbols-lock-outline"
          label="Disabled — runtime locked"
          description="Uploads are disabled while the runtime is in a locked state."
          disabled
        />
        <UFileUpload
          icon="i-material-symbols-check-circle-outline"
          label="Highlighted — active dropzone"
          description="The job scheduler is waiting for your input manifest."
          color="success"
          :highlight="true"
        />
        <UFileUpload
          icon="i-material-symbols-warning-outline"
          label="No dropzone"
          description="Click to open file picker — drag-and-drop disabled."
          :dropzone="false"
          color="warning"
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — job input manifest">
      <div class="w-full max-w-lg">
        <UFileUpload
          v-model="multiFiles"
          :multiple="true"
          layout="list"
          position="outside"
          icon="i-material-symbols-terminal-outline"
          label="Job input manifest"
          description="Upload one or more JSONL files. Each line must be a valid ARCP job descriptor."
          accept=".jsonl,.ndjson"
          color="primary"
          :file-delete="true"
          file-delete-icon="i-material-symbols-delete-outline"
        />
      </div>
    </GallerySection>
  </div>
</template>
