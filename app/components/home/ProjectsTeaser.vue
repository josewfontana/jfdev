<script setup lang="ts">
const { t, locale } = useI18n()
const collection = useLocaleCollection('projects')

const { data: projects } = await useAsyncData(
  () => `home-projects-${locale.value}`,
  () => queryCollection(collection.value)
    .where('draft', '=', false)
    .order('date', 'DESC')
    .select('path', 'title', 'description', 'tag', 'stack', 'cover', 'coverAlt', 'imageSlot')
    .all(),
  { watch: [locale] },
)

type HomeCard = {
  readonly key: string
  readonly to: string
  readonly tag: string
  readonly title: string
  readonly text: string
  readonly stack: readonly string[]
  readonly linkLabel: string
  readonly cover: string
  readonly coverAlt: string
  readonly imageSlot: string
}

// Experience closes the grid so the home section stays two balanced rows
// while JFDev Video Studio is hidden.
const cards = computed<readonly HomeCard[]>(() => [
  ...(projects.value ?? []).map(project => ({
    key: project.path,
    to: project.path.replace(/^\/en(?=\/)/, ''),
    tag: project.tag,
    title: project.title,
    text: project.description,
    stack: project.stack,
    linkLabel: t('projects.list.caseLink'),
    cover: project.cover ?? '',
    coverAlt: project.coverAlt ?? '',
    imageSlot: project.imageSlot,
  })),
  {
    key: 'experience',
    to: '/engineering#experience',
    tag: t('projects.list.experienceTag'),
    title: t('projects.list.experienceTitle'),
    text: t('projects.list.experienceText'),
    stack: [t('projects.list.experienceStack')],
    linkLabel: t('projects.list.experienceLink'),
    cover: '/images/projects/experience/cover.png',
    coverAlt: t('projects.list.experienceCoverAlt'),
    imageSlot: '/images/projects/experience/cover.png',
  },
])
</script>

<template>
  <section
    id="projects"
    class="bg-background py-section"
  >
    <LayoutContainer>
      <UiSectionHeader
        :kicker="$t('home.projects.kicker')"
        :title-start="$t('home.projects.titleStart')"
        :title-end="$t('home.projects.titleEnd')"
        :lead="$t('home.projects.lead')"
      />
      <ul class="grid gap-3.5 md:grid-cols-2">
        <li
          v-for="card in cards"
          :key="card.key"
          class="grid"
        >
          <ProjectsCard
            :to="card.to"
            :tag="card.tag"
            :title="card.title"
            :text="card.text"
            :stack="card.stack"
            :link-label="card.linkLabel"
            :cover="card.cover"
            :cover-alt="card.coverAlt"
            :image-slot="card.imageSlot"
          />
        </li>
      </ul>
      <UiArrowLink
        to="/projects"
        class="mt-8"
      >
        {{ $t('home.projects.link') }}
      </UiArrowLink>
    </LayoutContainer>
  </section>
</template>
