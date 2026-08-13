<script setup lang="ts">
const { t } = useI18n()

defineProps<{
  title: string
  items: Array<{
    key: string
    label: string
    href: string
  }>
  portalTitle: string
  portalDescription: string
  portalAction: string
  portalMeta: string
}>()

const newProducts = computed(() => [
  { key: 'p1', name: t('dashboard.sidebar.items.p1.name'), price: '640 грн' },
  { key: 'p2', name: t('dashboard.sidebar.items.p2.name'), price: '210 грн' },
  { key: 'p3', name: t('dashboard.sidebar.items.p3.name'), price: '185 грн' }
])

const promoSlideCount = 2
const activeSlide = computed(() => ({
  title: t('dashboard.sidebar.promoTitle'),
  meta: t('dashboard.sidebar.promoMeta')
}))
</script>

<template>
  <aside class="space-y-4">
    <!-- <div class="rounded-3xl border border-orange-200 bg-orange-50 p-5">
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">{{ t('dashboard.sidebar.debtLabel') }}</p>
      <p class="mt-2 text-2xl font-semibold text-slate-900">12 450 грн</p>
      <p class="mt-1 text-sm text-slate-600">{{ t('dashboard.sidebar.debtOverdue') }}</p>
      <button
        type="button"
        class="mt-4 inline-flex items-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
      >
        {{ t('dashboard.sidebar.debtPay') }}
      </button>
    </div> -->

    <!-- <div class="overflow-hidden rounded-3xl bg-slate-900 text-white shadow-sm">
      <div class="space-y-1 p-5">
        <p class="text-base font-semibold leading-snug">{{ activeSlide.title }}</p>
        <p class="text-xs text-slate-400">{{ activeSlide.meta }}</p>
      </div>
      <div class="flex justify-center gap-1.5 pb-4">
        <span
          v-for="index in promoSlideCount"
          :key="index"
          class="h-1.5 w-1.5 rounded-full"
          :class="index === 1 ? 'bg-orange-400' : 'bg-white/20'"
        />
      </div>
    </div> -->

    <!-- <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <p class="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{{ t('dashboard.sidebar.newProductsTitle') }}</p>
      <ul class="mt-3 space-y-3">
        <li v-for="item in newProducts" :key="item.key" class="flex items-center gap-3">
          <div class="h-10 w-10 shrink-0 rounded-xl bg-slate-100" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-slate-900">{{ item.name }}</p>
          </div>
          <p class="shrink-0 text-sm font-semibold text-orange-600">{{ item.price }}</p>
        </li>
      </ul>
    </div> -->

    <div class="rounded-3xl bg-slate-900 p-6 text-white shadow-sm">
      <p class="text-sm uppercase tracking-[0.28em] text-slate-400">{{ title }}</p>
      <nav class="mt-4 space-y-2 border-b border-white/10 pb-6">
        <a
          v-for="(item, index) in items"
          :key="item.key"
          :href="item.href"
          class="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
        >
          <span>{{ item.label }}</span>
          <span class="text-slate-500">{{ String(index + 1).padStart(2, '0') }}</span>
        </a>
      </nav>

      <div class="mt-6 space-y-4">
        <p class="text-xs uppercase tracking-[0.22em] text-orange-400">{{ portalTitle }}</p>
        <p class="text-sm leading-6 text-slate-300">{{ portalDescription }}</p>
        <a
          href="#products"
          class="inline-flex items-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
        >
          {{ portalAction }}
        </a>
        <p class="text-sm text-slate-500">{{ portalMeta }}</p>
      </div>
    </div>
  </aside>
</template>