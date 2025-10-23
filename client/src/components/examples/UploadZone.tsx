import UploadZone from '../UploadZone';

export default function UploadZoneExample() {
  return (
    <div className="p-8">
      <UploadZone onUpload={(file) => console.log('Uploaded:', file.name)} />
    </div>
  );
}
