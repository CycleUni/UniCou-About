---
layout: page
title: 團隊成員
description: UniCou 由 CycleUni 團隊開發與營運，認識背後的成員。
---

<script setup>
import {
  VPTeamPage,
  VPTeamPageTitle,
  VPTeamPageSection,
  VPTeamMembers
} from 'vitepress/theme-without-fonts'

// Keep each entry to what the member chose to share: name, avatar, GitHub
// link and a short line about themself. No contact details or personal photos.
const members = [
  {
    avatar: 'https://github.com/kenchou2006.png',
    name: '周恭煥',
    title: '產品開發',
    desc: '致理科技大學資訊管理系大二學生，希望課堂上的點名、提問與回饋更順暢，所以開發了 UniCou。',
    links: [{ icon: 'github', link: 'https://github.com/kenchou2006' }]
  }
]
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>CycleUni 團隊</template>
    <template #lead>
      UniCou 由 CycleUni 團隊開發與營運。我們是一群大學生，想讓每一堂課的互動都留下紀錄，而不是散落在好幾個工具裡。
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers :members="members" />
  <VPTeamPageSection>
    <template #title>聯絡我們</template>
    <template #lead>
      帳號、課程或個人資料相關問題，請來信
      <a href="mailto:support@unicou.app">support@unicou.app</a>，或透過
      <a href="https://github.com/CycleUni">GitHub</a> 與我們聯繫。
    </template>
  </VPTeamPageSection>
</VPTeamPage>
