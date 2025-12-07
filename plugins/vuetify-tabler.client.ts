import { h } from 'vue'
import type { IconSet, IconProps } from 'vuetify'
import * as TablerIcons from '@tabler/icons-vue'

const tabler: IconSet = {
  component: (props: IconProps) => {
    const iconName = (props.icon as string).replace('tabler-', '')
    
    const pascalCase = iconName
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('')
    
    const iconComponent = (TablerIcons as any)[`Icon${pascalCase}`]
    
    if (iconComponent) {
      return h(iconComponent, {
        size: (props as any).size || 24,
        stroke: 2
      })
    }
    
    return h('span', '?')
  }
}

export default defineNuxtPlugin(() => {
  return {
    provide: {
      vuetifyIconSet: tabler
    }
  }
})
