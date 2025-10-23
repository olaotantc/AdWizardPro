import { Upload, FileImage } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface UploadZoneProps {
  onFileSelect?: (file: File) => void;
  currentImage?: string;
  isUploading?: boolean;
}

export default function UploadZone({ onFileSelect, currentImage, isUploading }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      onFileSelect?.(imageFile);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect?.(file);
    }
  };

  return (
    <Card
      className={`relative border-2 border-dashed transition-all duration-200 ${
        isDragging 
          ? 'border-primary bg-primary/5 shadow-lg' 
          : 'border-border hover-elevate'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid="upload-zone"
    >
      <label className="block cursor-pointer p-12">
        <input
          type="file"
          className="hidden"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          data-testid="input-file-upload"
          disabled={isUploading}
        />
        
        <div className="flex flex-col items-center gap-4 text-center">
          {isUploading ? (
            <>
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary animate-pulse" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-foreground mb-1">
                  Uploading...
                </p>
              </div>
            </>
          ) : currentImage ? (
            <>
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileImage className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-foreground mb-1">
                  Image uploaded
                </p>
                <p className="text-[12px] text-muted-foreground">
                  Click to replace
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                <Upload className="w-8 h-8 text-muted-foreground" />
              </div>
              <div>
                <p className="text-[15px] font-medium text-foreground mb-1">
                  Drop your product image here
                </p>
                <p className="text-[14px] text-muted-foreground">
                  or click to browse • JPG, PNG, WEBP
                </p>
              </div>
            </>
          )}
        </div>
      </label>
    </Card>
  );
}
