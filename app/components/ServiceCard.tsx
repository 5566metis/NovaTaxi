import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  price?: string;
  priceUnit?: string;
  icon: string;
  tag?: string;
  href: string;
}

export default function ServiceCard({ title, description, price, priceUnit, icon, tag, href }: ServiceCardProps) {
  return (
    <Link href={href} className="service-card">
      {tag && <span className="tag">{tag}</span>}
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {price && (
        <div className="price">
          {price} <span>{priceUnit}</span>
        </div>
      )}
    </Link>
  );
}