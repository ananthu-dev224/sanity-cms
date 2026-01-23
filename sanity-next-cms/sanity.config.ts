import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import { schemaTypes } from './schema'
import { structure } from './structure'

export default defineConfig({
  name: 'default',
  title: 'sanity-next-cms',

  projectId: '4l3tjdka',
  dataset: 'production',

  plugins: [structureTool(
     {
      structure: structure,
     }
  ), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
