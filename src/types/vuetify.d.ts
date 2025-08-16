import type { VForm } from 'vuetify/components'

declare global {
  type VFormRef = InstanceType<typeof VForm>
}
