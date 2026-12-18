import Link from "next/link";

interface TextLinkProps {
    href: string;
    texto: string;
}

export function TextLink({ href, texto }: TextLinkProps) {
    return(
        <Link href={href} className="text-sm font-medium text-emerald-700 hover:underline">
            {texto}
        </Link>
    )
}