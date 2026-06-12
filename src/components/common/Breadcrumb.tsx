import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  items: Array<{ label: string; href: string }>;
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb py-2">
      <Link to="/" className="breadcrumb-item flex items-center">
        <Home className="w-4 h-4 mr-1" />
        Startseite
      </Link>
      {items.map((item, index) => (
        <div key={item.href} className="flex items-center">
          <ChevronRight className="breadcrumb-separator w-4 h-4 mx-2" />
          {index === items.length - 1 ? (
            <span className="text-ksph-blue-dark font-medium">{item.label}</span>
          ) : (
            <Link to={item.href} className="breadcrumb-item">
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
