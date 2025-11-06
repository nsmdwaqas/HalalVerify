import QRCodeDisplay from '../QRCodeDisplay';

export default function QRCodeDisplayExample() {
  return (
    <div className="p-8">
      <QRCodeDisplay url="https://halalverify.app/certificate/123" size={200} />
    </div>
  );
}
