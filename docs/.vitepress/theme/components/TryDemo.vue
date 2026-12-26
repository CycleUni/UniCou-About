<script setup>
// A screenshot with a "try it now" button that swaps in the demo App
// (https://unicou.app/demo/, built and served by CycleUni/UniCou) at
// the page the screenshot shows. Nothing loads until the reader presses the button, and
// only one demo runs per page: opening another closes the first, so the
// Flutter engine is downloaded and started once. data-href puts the demo's
// address in the page's Markdown version (../../agent-md.mjs).
import { computed } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  // The App's route, e.g. /courses/<id>/attendance.
  path: { type: String, required: true },
})

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const id = Symbol()
const open = computed(() => active.value === id)
// The demo App lives at unicou.app/demo/ (not under /about), so this is a
// full address; ?lang= and the #route are read by the App as before.
const DEMO = 'https://unicou.app/demo/'
const src = computed(() => `${DEMO}?lang=${en.value ? 'en' : 'zh'}#${props.path}`)
const t = computed(() =>
  en.value
    ? { try: 'Try it now', note: 'Runs a sample course in your browser. Nothing is saved.', newTab: 'Open in a new tab', close: 'Close' }
    : { try: '立刻體驗', note: '在瀏覽器裡操作一門示範課程，不會留下任何資料。', newTab: '在新分頁開啟', close: '關閉' },
)
</script>

<script>
import { ref as sharedRef } from 'vue'
// Which demo on the page is open (one at a time).
const active = sharedRef(null)
</script>

<template>
  <figure class="try-demo">
    <div v-if="!open" class="try-demo__shot">
      <slot />
      <button type="button" class="try-demo__button" :data-href="src" @click="active = id">▶ {{ t.try }}</button>
    </div>
    <template v-else>
      <iframe class="try-demo__frame" :src="src" :title="t.try" allow="clipboard-write" />
      <figcaption class="try-demo__bar">
        <span>{{ t.note }}</span>
        <a :href="src" target="_blank" rel="noopener">{{ t.newTab }}</a>
        <button type="button" @click="active = null">{{ t.close }}</button>
      </figcaption>
    </template>
  </figure>
</template>
