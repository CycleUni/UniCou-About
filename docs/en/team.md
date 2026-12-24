---
layout: page
title: The Team
description: UniCou is built and run by the CycleUni team. Meet the people behind it.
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
    name: 'Chou Kung Huan (周恭煥)',
    title: 'Product & Engineering',
    desc: 'A second-year Information Management student at Chihlee University of Technology who built UniCou to make attendance, questions and feedback in class run more smoothly.',
    links: [{ icon: 'github', link: 'https://github.com/kenchou2006' }]
  }
]
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>The CycleUni Team</template>
    <template #lead>
      UniCou is a CycleUni product, currently built and run by one university student who wants every lesson's interaction to leave a record, instead of being scattered across several tools.
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers :members="members" />
  <VPTeamPageSection>
    <template #title>Contact us</template>
    <template #lead>
      For questions about your account, courses or personal data, email
      <a href="mailto:support@unicou.app">support@unicou.app</a> or contact us on
      <a href="https://github.com/CycleUni">GitHub</a>.
    </template>
  </VPTeamPageSection>
</VPTeamPage>
