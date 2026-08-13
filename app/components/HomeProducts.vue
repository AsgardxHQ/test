<script setup lang="ts">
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
  products: Array<{
    key: string
    name: string
    description: string
    price: string
  }>
}>()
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

      <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="product in products"
          :key="product.key"
          class="rounded-3xl border border-slate-200 bg-slate-50 p-6"
        >
          <div class="flex items-start justify-between gap-4">
            <h3 class="text-xl font-semibold text-slate-900">{{ product.name }}</h3>
            <span class="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
              {{ product.price }}
            </span>
          </div>
          <p class="mt-4 text-sm leading-6 text-slate-600">{{ product.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>