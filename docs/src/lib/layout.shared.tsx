import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared'

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'lbxai-NEW',
  repo: 'iwhaleCopilot',
  branch: 'main'
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'iwhaleCopilot'
    },
    links: [],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`
  }
}
