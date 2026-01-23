import { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Root')
    .items([
      // CONTENT
      S.listItem()
        .title('Content')
        .child(
          S.list()
            .title('Content')
            .items([
              S.documentTypeListItem('page').title('Pages'),
              S.documentTypeListItem('post').title('Blogs'),
            ])
        ),

      S.divider(),

      // GLOBAL
      S.listItem()
        .title('Global')
        .child(
          S.list()
            .title('Global')
            .items([
              S.documentTypeListItem('navigation').title('Navigation'),
              S.documentTypeListItem('footer').title('Footer'),
              S.documentTypeListItem('settings').title('Settings'),
            ])
        ),
    ])
