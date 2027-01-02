import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src',
  // `build/` still holds ignored output from the old Flutter site on some machines.
  buildDirectory: 'dist',
  ssr: false,
  prerender: true,
} satisfies Config
