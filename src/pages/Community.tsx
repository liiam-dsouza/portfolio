import { community } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { CommunityGrid } from '@/components/cards/CommunityGrid'

export function Community() {
  return (
    <Page>
      <Seo title="Community" description="Liam D'Souza's leadership and community roles." />
      <PageHeader
        path="/community"
        title="Community"
        intro="The committees, societies and events I help run, mostly around getting students and emerging professionals into tech."
      />
      <div className="mt-10">
        {community.length ? (
          <CommunityGrid roles={community} />
        ) : (
          <p className="text-muted">// nothing listed yet.</p>
        )}
      </div>
    </Page>
  )
}
