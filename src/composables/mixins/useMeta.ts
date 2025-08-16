import type { ComputedRef } from 'vue'

type Meta = {
  title: string | ComputedRef<string>
  description: string | ComputedRef<string>
  type?: string
  image?: string
}

export const useMeta = (meta: Meta): void => {
  const route = useRoute()
  const runtimeConfig = useRuntimeConfig()

  useHead({
    title: meta.title,
    meta: [
      {
        key: 'description',
        name: 'description',
        content: meta.description,
      },
      {
        key: 'og:title',
        property: 'og:title',
        content: `${meta.title} | ${runtimeConfig.public.title}`,
      },
      {
        key: 'og:description',
        property: 'og:description',
        content: meta.description,
      },
      {
        key: 'og:url',
        property: 'og:url',
        content: `${runtimeConfig.public.url + route.name}/`,
      },
      // { key: 'og:type', property: 'og:type', content: meta.type },
      // { key: 'og:image', property: 'og:image', content: meta.image }
    ],
  })
}
