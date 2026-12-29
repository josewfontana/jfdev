<script setup lang="ts">
const { locale } = useI18n()
const collection = useLocaleCollection('projects')

const { data: projects } = await useAsyncData(
  () => `home-projects-${locale.value}`,
  () => queryCollection(collection.value)
    .order('date', 'DESC')
    .select('path', 'title', 'description', 'tag', 'stack', 'cover', 'coverAlt', 'imageSlot')
    .all(),
  { watch: [locale] },
)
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
      <ul
        v-if="projects?.length"
        class="grid gap-3.5 md:grid-cols-2"
      >
        <li
          v-for="project in projects"
          :key="project.path"
          class="grid"
        >
          <ProjectsCard
            :to="project.path.replace(/^\/en(?=\/)/, '')"
            :tag="project.tag"
            :title="project.title"
            :text="project.description"
            :stack="project.stack"
            :link-label="$t('projects.list.caseLink')"
            :cover="project.cover ?? ''"
            :cover-alt="project.coverAlt ?? ''"
            :image-slot="project.imageSlot"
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
