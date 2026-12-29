<template>
  <section
    id="about"
    class="theme-dark bg-brand-charcoal py-section text-foreground"
  >
    <LayoutContainer>
      <UiKicker>{{ $t('home.about.kicker') }}</UiKicker>
      <div class="grid gap-3.5 md:grid-cols-12">
        <div class="flex overflow-hidden rounded-card bg-surface md:col-span-4">
          <UiMediaSlot
            :src="FOUNDER_PHOTO.src"
            :alt="$t('home.about.photoAlt')"
            :slot-path="FOUNDER_PHOTO.slotPath"
            kind="photo"
            class="h-full min-h-80 w-full"
          />
        </div>
        <div class="flex min-h-80 flex-col justify-between gap-10 rounded-card bg-surface p-8 md:col-span-8 md:min-h-120 md:p-14">
          <div>
            <h2 class="text-section text-balance">
              <span class="block">{{ $t('home.about.titleStart') }}</span>
              <span class="block">{{ $t('home.about.titleEnd') }}</span>
            </h2>
            <p class="mt-6 max-w-xl leading-relaxed text-text-muted">
              {{ $t('home.about.text') }}
            </p>
            <p class="mt-4 max-w-xl leading-relaxed text-text-muted">
              {{ $t('home.about.companies') }}
            </p>
          </div>
          <div class="flex flex-col items-start gap-6">
            <p class="text-xs tracking-[0.18em] text-text-muted uppercase">
              {{ $t('home.about.note') }}
            </p>
            <div class="flex flex-wrap gap-6">
              <UiArrowLink
                :to="CONTACT.linkedinUrl"
                new-tab
              >
                {{ $t('home.about.linkedin') }}
              </UiArrowLink>
              <UiArrowLink to="/engineering">
                {{ $t('home.about.link') }}
              </UiArrowLink>
            </div>
          </div>
        </div>
      </div>
    </LayoutContainer>
  </section>
</template>
