<script setup lang="ts">
const { t } = useI18n()

defineProps<{
  subtitle: string
  currentLocale: string
  switchLocalePath: (locale: string) => string
}>()

const cartCount = 3
const notificationCount = 5
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white">
    <div class="mx-auto flex w-full max-w-[1440px] items-center gap-4 px-6 py-3 lg:px-8">
      <div class="flex items-center gap-3">
        <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-sm font-bold tracking-[0.24em] text-white">
          OM
        </div>
        <div class="hidden sm:block">
          <p class="text-lg font-semibold leading-tight text-slate-900">Omega</p>
          <p class="text-xs text-slate-500">{{ subtitle }}</p>
        </div>
      </div>

      <div class="relative flex-1">
        <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
        </svg>
        <input
          type="search"
          :placeholder="t('dashboard.header.searchPlaceholder')"
          class="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
        />
      </div>

      <button
        type="button"
        class="hidden items-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-400 md:inline-flex"
      >
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        {{ t('dashboard.header.quickOrder') }}
      </button>

      <button type="button" class="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        <span
          v-if="notificationCount"
          class="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-semibold text-white"
        >
          {{ notificationCount }}
        </span>
      </button>

      <button type="button" class="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h1.5l1.6 9.6A2 2 0 008.06 14.4h8.28a2 2 0 001.96-1.6L20 6H6" />
          <circle cx="9" cy="19" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="16" cy="19" r="1.4" fill="currentColor" stroke="none" />
        </svg>
        <span
          v-if="cartCount"
          class="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-semibold text-white"
        >
          {{ cartCount }}
        </span>
      </button>

      <div class="flex items-center gap-1 rounded-full bg-slate-100 p-1">
        <NuxtLink
          v-for="code in ['ua', 'ru']"
          :key="code"
          :to="switchLocalePath(code)"
          class="rounded-full px-3 py-1.5 text-xs font-medium transition"
          :class="currentLocale === code ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'"
        >
          {{ code.toUpperCase() }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>