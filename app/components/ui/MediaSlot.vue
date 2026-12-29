<script setup lang="ts">
/**
 * Cover or portrait. When `src` is empty, a marked slot shows the public path
 * so the file can be dropped in later without changing layout.
 */
const { src = '', alt, slotPath, kind = 'image' } = defineProps<{
  src?: string | null
  alt: string
  slotPath: string
  kind?: 'image' | 'photo'
}>()

const mediaSrc = computed(() => src ?? '')
const hasMedia = computed(() => mediaSrc.value.length > 0)
</script>

<template>
  <figure
    class="relative overflow-hidden"
    :data-image-slot="kind === 'image' ? slotPath : undefined"
    :data-photo-slot="kind === 'photo' ? slotPath : undefined"
  >
    <NuxtImg
      v-if="hasMedia"
      :src="mediaSrc"
      :alt="alt"
      :width="kind === 'photo' ? 1152 : 1600"
      :height="kind === 'photo' ? 864 : 900"
      class="size-full object-cover"
      :class="kind === 'photo' ? 'object-[center_20%]' : 'object-center'"
      loading="lazy"
    />
    <div
      v-else
      class="flex size-full min-h-full flex-col items-center justify-center gap-3 border border-dashed border-white/50 bg-brand-charcoal px-6 py-8 text-center text-brand-ivory"
    >
      <p class="text-eyebrow font-bold tracking-[0.16em] uppercase">
        {{ kind === 'photo' ? $t('media.photoSlotLabel') : $t('media.imageSlotLabel') }}
      </p>
      <p class="max-w-xs text-sm leading-relaxed text-brand-ivory/80">
        {{ $t('media.slotHint') }}
      </p>
      <p class="font-mono text-xs break-all text-brand-ivory">
        {{ slotPath }}
      </p>
    </div>
  </figure>
</template>
