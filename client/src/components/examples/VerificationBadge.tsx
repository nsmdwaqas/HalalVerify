import VerificationBadge from '../VerificationBadge';

export default function VerificationBadgeExample() {
  return (
    <div className="flex flex-col gap-4 p-8">
      <VerificationBadge mosqueName="Central Mosque" size="sm" />
      <VerificationBadge mosqueName="Downtown Islamic Center" size="lg" />
    </div>
  );
}
