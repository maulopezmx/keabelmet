import Link from "next/link"
import Image from "next/image"

export default function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="logo">
      <span className="logo-mark" style={{ borderRadius: "50%", overflow: "hidden" }}>
        <Image src="/logo-circle.png" alt="Keabelmet" width={34} height={34} style={{ width: "100%", height: "100%", display: "block" }} />
      </span>
      Keabelmet
    </Link>
  )
}
