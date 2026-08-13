<script setup lang="ts">
const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const headerSubtitle = computed(() => t('layout.logoSubtitle'))
const sidebarTitle = computed(() => t('layout.sidebarTitle'))
const portalContent = computed(() => ({
  title: t('sidebar.portalTitle'),
  description: t('sidebar.portalDescription'),
  action: t('sidebar.portalAction'),
  meta: t('sidebar.portalMeta')
}))
const productContent = computed(() => ({
  badge: t('products.badge'),
  title: t('products.title'),
  description: t('products.description'),
  priceLabel: t('products.priceLabel')
}))

const navigation = computed(() => [
  { key: 'home', label: t('home'), href: '#top' },
  { key: 'catalog', label: t('nav.catalog'), href: '#products' },
  { key: 'brands', label: t('nav.brands'), href: '#products' },
  { key: 'delivery', label: t('nav.delivery'), href: '#products' },
  { key: 'contacts', label: t('contacts'), href: '#footer' }
])

const stats = computed(() => [
  { key: 'stock', value: t('products.stats.stock.value'), label: t('products.stats.stock.label') },
  { key: 'delivery', value: t('products.stats.delivery.value'), label: t('products.stats.delivery.label') },
  { key: 'support', value: t('products.stats.support.value'), label: t('products.stats.support.label') }
])

const highlights = computed(() => [
  {
    key: 'quality',
    title: t('products.highlights.quality.title'),
    description: t('products.highlights.quality.description')
  },
  {
    key: 'payment',
    title: t('products.highlights.payment.title'),
    description: t('products.highlights.payment.description')
  },
  {
    key: 'range',
    title: t('products.highlights.range.title'),
    description: t('products.highlights.range.description')
  },
  {
    key: 'logistics',
    title: t('products.highlights.logistics.title'),
    description: t('products.highlights.logistics.description')
  }
])

</script>

<template>
  <div id="top" class="min-h-screen bg-[radial-gradient(circle_at_top,#ffe7d6,transparent_26%),linear-gradient(180deg,#fff7f1_0%,#f2f5f8_28%,#eef2f6_100%)] text-slate-900">
    <HomeHeader
      :subtitle="headerSubtitle"
      :current-locale="locale"
      :switch-locale-path="switchLocalePath"
    />

    <main class="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-8 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
      <HomeSidebar
        :title="sidebarTitle"
        :items="navigation"
        :portal-title="portalContent.title"
        :portal-description="portalContent.description"
        :portal-action="portalContent.action"
        :portal-meta="portalContent.meta"
      />

      <HomeProducts
        :badge="productContent.badge"
        :title="productContent.title"
        :description="productContent.description"
        :price-label="productContent.priceLabel"
        :stats="stats"
        :highlights="highlights"
      />
    </main>

    <footer id="footer" class="border-t border-slate-200 bg-white/80">
      <div class="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-6 py-6 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>{{ t('footer.company') }}</p>
      </div>
    </footer>
  </div>
</template>