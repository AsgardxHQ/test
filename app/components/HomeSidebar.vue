<script setup lang="ts">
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
</script>

<template>
  <aside class="bg-slate-900 p-6 text-white shadow-sm lg:h-full">
    <p class="text-sm uppercase tracking-[0.28em] text-slate-400">{{ title }}</p>
    <nav class="mt-6 space-y-2 border-b border-white/10 pb-6">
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
  </aside>
</template>