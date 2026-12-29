<script setup lang="ts">
/**
 * Portfolio card. Artwork is either the project cover or a marked image slot.
 */
const { to, tag, title, text, stack, linkLabel, cover = '', coverAlt = '', imageSlot } = defineProps<{
  to: string
  tag: string
  title: string
  text: string
  stack: readonly string[]
  linkLabel: string
  cover?: string | null
  coverAlt?: string | null
  imageSlot: string
}>()
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-card border border-border-default bg-surface transition hover:bg-surface-elevated motion-safe:hover:-translate-y-1">
    <UiMediaSlot
      :src="cover"
      :alt="coverAlt || title"
      :slot-path="imageSlot"
      class="aspect-video w-full"
    />
    <div class="flex flex-1 flex-col p-7 md:p-8">
      <p class="text-eyebrow font-bold text-primary uppercase">
        {{ tag }}
      </p>
      <h3 class="mt-4 mb-3 text-card">
        {{ title }}
      </h3>
      <p class="mb-6 text-sm leading-relaxed text-text-muted">
        {{ text }}
      </p>
      <ul
        class="mb-8 flex flex-wrap gap-2"
        :aria-label="$t('projects.case.stackLabel')"
      >
        <UiChip
          v-for="tech in stack"
          :key="tech"
        >
          {{ tech }}
        </UiChip>
      </ul>
      <div class="mt-auto border-t border-border-default pt-6">
        <UiArrowLink :to="to">
          {{ linkLabel }}
        </UiArrowLink>
      </div>
    </div>
  </article>
</template>
