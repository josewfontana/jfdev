import type { ComputedRef } from 'vue'

type UsePrimaryContact = {
  readonly href: ComputedRef<string>
}

/** Site-wide primary action: WhatsApp with the generic starter message. */
export function usePrimaryContact(): UsePrimaryContact {
  const { t } = useI18n()
  const href = computed(() => whatsappUrl(t('home.contact.messageGeneric')))
  return { href }
}
