<script setup lang="ts">
import { BriefcaseBusinessIcon } from '@lucide/vue'

const { t } = useI18n()
</script>

<template>
  <article class="min-h-64 rounded-card border border-border-default bg-surface p-6">
    <p class="mb-6 text-eyebrow font-bold text-primary uppercase">
      {{ t('engineering.cv.badgeTitle') }}
    </p>
    <div class="flex h-[calc(100%-2.5rem)] flex-col justify-center">
      <div class="mb-5 flex size-14 items-center justify-center rounded-full bg-primary text-white">
        <BriefcaseBusinessIcon
          :size="28"
          aria-hidden="true"
        />
      </div>
      <h3 class="mb-1 text-card font-bold">
        {{ t('engineering.cv.badgeName') }}
      </h3>
      <p class="mb-6 text-sm text-text-muted">
        {{ t('engineering.cv.badgeRole') }}
      </p>
      <UiArrowLink
        :to="CONTACT.linkedinUrl"
        new-tab
      >
        {{ t('engineering.cv.badgeFallback') }}
      </UiArrowLink>
    </div>
  </article>
</template>
