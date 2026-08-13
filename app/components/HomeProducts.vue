<script setup lang="ts">
const { t } = useI18n()

defineProps<{
  badge: string
  title: string
  description: string
  priceLabel: string
  stats: Array<{
    key: string
    value: string
    label: string
  }>
  highlights: Array<{
    key: string
    title: string
    description: string
  }>
}>()

const tableProducts = computed(() => [
  {
    key: 'p1',
    name: t('dashboard.table.items.p1.name'),
    code: 'МАЗ 5551-1301010',
    brand: 'LUZAR',
    price: '4 250',
    qty: 1,
    stockKyiv: true,
    stockOdesa: true,
    analogsCount: 3
  },
  {
    key: 'p2',
    name: t('dashboard.table.items.p2.name'),
    code: 'КАМАЗ 5320-3501070',
    brand: 'КАМАЗ',
    price: '1 980',
    qty: 2,
    stockKyiv: true,
    stockOdesa: false,
    analogsCount: 5
  },
  {
    key: 'p3',
    name: t('dashboard.table.items.p3.name'),
    code: 'МАЗ 5336-2902012',
    brand: 'ЧЗАП',
    price: '6 720',
    qty: 1,
    stockKyiv: false,
    stockOdesa: true,
    analogsCount: 2
  },
  {
    key: 'p4',
    name: t('dashboard.table.items.p4.name'),
    code: 'DAF XF 1907628',
    brand: 'MANN',
    price: '540',
    qty: 4,
    stockKyiv: true,
    stockOdesa: true,
    analogsCount: 7
  },
  {
    key: 'p5',
    name: t('dashboard.table.items.p5.name'),
    code: 'МАЗ 64229-3519210',
    brand: 'Wabco',
    price: '2 310',
    qty: 1,
    stockKyiv: true,
    stockOdesa: true,
    analogsCount: 1
  },
  {
    key: 'p6',
    name: t('dashboard.table.items.p6.name'),
    code: 'ГАЗ 3307-2912432',
    brand: 'ГАЗ',
    price: '185',
    qty: 6,
    stockKyiv: false,
    stockOdesa: false,
    analogsCount: 4
  }
])
</script>

<template>
  <section id="products" class="space-y-6">
    <div class="overflow-hidden rounded-[32px] bg-slate-950 text-white shadow-sm">
      <div class="grid gap-8 px-6 py-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:px-8 lg:py-10">
        <div>
          <p class="text-sm uppercase tracking-[0.28em] text-orange-400">{{ badge }}</p>
          <h1 class="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {{ title }}
          </h1>
          <p class="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {{ description }}
          </p>
        </div>

        <div class="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <div
            v-for="stat in stats"
            :key="stat.key"
            class="rounded-3xl border border-white/10 bg-white/5 p-4"
          >
            <p class="text-2xl font-semibold text-white">{{ stat.value }}</p>
            <p class="mt-2 text-sm leading-6 text-slate-300">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="highlight in highlights"
        :key="highlight.key"
        class="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
      >
        <h2 class="text-base font-semibold text-slate-900">{{ highlight.title }}</h2>
        <p class="mt-3 text-sm leading-6 text-slate-600">{{ highlight.description }}</p>
      </article>
    </div>

    <div class="rounded-[32px] bg-white p-6 shadow-sm lg:p-8">
      <div class="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm uppercase tracking-[0.28em] text-orange-500">{{ priceLabel }}</p>
          <h2 class="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            {{ badge }}
          </h2>
        </div>
      </div>

      <div class="mt-6 divide-y divide-slate-100">
        <div class="hidden gap-4 pb-3 text-xs uppercase tracking-wide text-slate-400 lg:grid lg:grid-cols-[64px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto_auto]">
          <span>{{ t('dashboard.table.columns.photo') }}</span>
          <span>{{ t('dashboard.table.columns.name') }}</span>
          <span>{{ t('dashboard.table.columns.brand') }}</span>
          <span>{{ t('dashboard.table.columns.price') }}</span>
          <span>{{ t('dashboard.table.columns.availability') }}</span>
          <span>{{ t('dashboard.table.columns.quantity') }}</span>
          <span>{{ t('dashboard.table.columns.actions') }}</span>
        </div>

        <div
          v-for="product in tableProducts"
          :key="product.key"
          class="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-x-4 gap-y-3 py-5 sm:grid-cols-[64px_minmax(0,1fr)_auto] lg:grid-cols-[64px_minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto_auto] lg:items-center lg:gap-y-0"
        >
          <div class="row-span-2 h-16 w-16 rounded-2xl bg-slate-100 sm:row-span-1 lg:h-12 lg:w-12" />

          <div>
            <p class="font-medium text-slate-900">{{ product.name }}</p>
            <p class="mt-0.5 text-xs text-slate-500">{{ product.code }}</p>
          </div>

          <p class="text-sm text-slate-600 lg:contents">
            <span class="text-xs uppercase tracking-wide text-slate-400 lg:hidden">{{ t('dashboard.table.brandMobileLabel') }} </span>{{ product.brand }}
          </p>

          <div>
            <p class="font-semibold text-slate-900">{{ product.price }} грн</p>
            <p class="text-xs text-slate-400">{{ t('dashboard.table.vatLabel') }}</p>
          </div>

          <div class="flex items-center gap-2 text-xs text-slate-500">
            <span class="flex items-center gap-1">
              <span class="h-2 w-2 rounded-full" :class="product.stockKyiv ? 'bg-emerald-500' : 'bg-slate-300'" />
              {{ t('dashboard.table.cityKyiv') }}
            </span>
            <span class="flex items-center gap-1">
              <span class="h-2 w-2 rounded-full" :class="product.stockOdesa ? 'bg-emerald-500' : 'bg-slate-300'" />
              {{ t('dashboard.table.cityOdesa') }}
            </span>
          </div>

          <div class="inline-flex items-center rounded-full border border-slate-200">
            <button type="button" class="h-8 w-8 text-slate-500 transition hover:text-slate-900">-</button>
            <span class="w-8 text-center text-sm font-medium text-slate-900">{{ product.qty }}</span>
            <button type="button" class="h-8 w-8 text-slate-500 transition hover:text-slate-900">+</button>
          </div>

          <div class="col-span-2 flex flex-wrap items-center gap-2 sm:col-span-1 lg:col-span-1">
            <button
              type="button"
              class="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-orange-700 transition hover:bg-orange-200"
            >
              {{ t('dashboard.table.analogsLabel') }} ({{ product.analogsCount }})
            </button>
            <button
              type="button"
              class="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700"
            >
              {{ t('dashboard.table.addToCart') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>