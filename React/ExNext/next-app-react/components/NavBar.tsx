'use client';
import MenuLink from "./MenuLink";
import { usePathname } from "next/navigation";
import { NavButton } from "./NavButton";
import { TextLink } from "./TextLink";

interface NavBarProps {
  onOpenCart: () => void;
  cartCount: number;
}

const navItems = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
  { label: 'Minha Conta', href: '/minha-conta' },
];

export default function NavBar({ onOpenCart, cartCount }: NavBarProps) {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-800 p-4">   
    <MenuLink />
    <div className="border-b border-slate-200 bg-white">
      <nav aria-label="Navegação principal" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <NavButton
              key={item.href}
              label={item.label}
              href={item.href}
              active={pathname === item.href}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <NavButton
            label={`Sacola (${cartCount})`}
            variant="solid"
            onClick={onOpenCart}
          />
        </div>
      </nav>
    </div>
    <hr />
    <div className="flex gap-4">
      <TextLink href="/sobre" texto="Sobre Nós" />
      <TextLink href="/contato" texto="Entre em Contato" />
      <TextLink href="/minha-conta" texto="Login" />
    </div>
    </nav>
  );
}