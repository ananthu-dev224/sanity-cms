import { SchemaTypeDefinition } from 'sanity'

import post from './schemas/post'
import page from './schemas/page'
import navigation from './schemas/navigation'
import footer from './schemas/footer'
import settings from './schemas/settings'

export const schemaTypes: SchemaTypeDefinition[] = [
  post,
  page,
  navigation,
  footer,
  settings
]
