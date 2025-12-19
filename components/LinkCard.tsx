export default function LinkCard({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      className="bg-white p-4 rounded-xl shadow hover:scale-105 transition"
    >
      {url}
    </a>
  )
}
