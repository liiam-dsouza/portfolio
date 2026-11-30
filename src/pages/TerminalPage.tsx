import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { Terminal } from '@/terminal/Terminal'

export function TerminalPage() {
  return (
    <Page>
      <Seo title="Terminal" description="An interactive terminal for exploring liamdsouza.com." />
      <PageHeader
        path="/terminal"
        title="Terminal"
        intro="Type `help` to start. Everything on the site is in here somewhere."
      />
      <div className="mt-8 h-[70vh] border-2 border-border-strong shadow-hard">
        <Terminal mode="page" />
      </div>
    </Page>
  )
}
