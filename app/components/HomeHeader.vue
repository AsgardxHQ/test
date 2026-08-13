<script setup lang="ts">
defineProps<{
  subtitle: string
  currentLocale: string
  switchLocalePath: (locale: string) => string
  navItems: Array<{
    key: string
    label: string
    href: string
  }>
  contactLabel: string
  contactValue: string
}>()
</script>

<template>
  <header class="border-b border-slate-200 bg-white/90 backdrop-blur">
    <div class="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-6 px-6 py-4 lg:px-8">
      <div class="flex items-center gap-3">
        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-sm font-bold tracking-[0.24em] text-white">
          OM
        </div>
        <div>
          <p class="text-lg font-semibold">Omega</p>
          <p class="text-sm text-slate-500">{{ subtitle }}</p>
        </div>
      </div>

      <nav class="hidden items-center gap-6 lg:flex">
        <a
          v-for="item in navItems"
          :key="item.key"
          :href="item.href"
          class="text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-3">
        <div class="hidden rounded-2xl border border-slate-200 px-4 py-2 text-right md:block">
          <p class="text-xs uppercase tracking-[0.22em] text-slate-400">{{ contactLabel }}</p>
          <p class="mt-1 text-sm font-semibold text-slate-900">{{ contactValue }}</p>
        </div>

        <div class="flex items-center gap-2 rounded-full bg-slate-100 p-1">
          <NuxtLink
            v-for="code in ['ua', 'ru']"
            :key="code"
            :to="switchLocalePath(code)"
            class="rounded-full px-4 py-2 text-sm font-medium transition"
            :class="currentLocale === code ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'"
          >
            {{ code.toUpperCase() }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>