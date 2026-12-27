import Markdown from 'react-markdown'

export function Manual({ markdown }: { markdown: string }) {
  return <Markdown>{markdown}</Markdown>
}
