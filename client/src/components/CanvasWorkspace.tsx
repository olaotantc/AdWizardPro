import { useState } from "react";
import { ZoomIn, ZoomOut, Maximize2, Layers, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import mockupImage from "@assets/generated_images/Lifestyle_ad_mockup_example_a39148b1.png";

interface Layer {
  id: string;
  name: string;
  visible: boolean;
}

interface CanvasWorkspaceProps {
  productImage?: string;
  selectedModelImage?: string;
  selectedPoseImage?: string;
  selectedSceneImage?: string;
  hasSelections?: boolean;
}

export default function CanvasWorkspace({ 
  productImage, 
  selectedModelImage, 
  selectedPoseImage, 
  selectedSceneImage,
  hasSelections 
}: CanvasWorkspaceProps) {
  const [zoom, setZoom] = useState(100);
  const [layers, setLayers] = useState<Layer[]>([
    { id: '1', name: 'Background', visible: true },
    { id: '2', name: 'Model', visible: true },
    { id: '3', name: 'Product', visible: true },
  ]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 10, 200));
    console.log('Zoom in:', zoom + 10);
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 10, 50));
    console.log('Zoom out:', zoom - 10);
  };

  const handleFitToScreen = () => {
    setZoom(100);
    console.log('Fit to screen');
  };

  const toggleLayer = (id: string) => {
    setLayers(prev =>
      prev.map(layer =>
        layer.id === id ? { ...layer, visible: !layer.visible } : layer
      )
    );
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomOut}
            data-testid="button-zoom-out"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-[14px] font-medium text-foreground min-w-[60px] text-center">
            {zoom}%
          </span>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleZoomIn}
            data-testid="button-zoom-in"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleFitToScreen}
            data-testid="button-fit-screen"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-muted-foreground" />
          <span className="text-[14px] font-medium text-muted-foreground">
            {layers.filter(l => l.visible).length} / {layers.length} layers
          </span>
        </div>
      </div>
      
      <div className="flex-1 relative overflow-hidden bg-muted/30">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div
            className="relative bg-background rounded-lg shadow-xl overflow-hidden"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            {productImage ? (
              <div className="relative w-[600px] h-[400px]">
                {hasSelections && (
                  <div className="absolute top-4 left-4 z-10">
                    <div className="bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-md text-[12px] font-medium">
                      Ad Preview
                    </div>
                  </div>
                )}
                
                {layers.find(l => l.id === '1')?.visible && selectedSceneImage && (
                  <img
                    src={selectedSceneImage}
                    alt="Background scene"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                
                {layers.find(l => l.id === '2')?.visible && (selectedModelImage || selectedPoseImage) && (
                  <img
                    src={selectedModelImage || selectedPoseImage}
                    alt="Model"
                    className="absolute inset-0 w-full h-full object-contain opacity-80"
                  />
                )}
                
                {layers.find(l => l.id === '3')?.visible && (
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <img
                      src={productImage}
                      alt="Product"
                      className="max-w-[300px] max-h-[300px] w-auto h-auto object-contain drop-shadow-2xl"
                    />
                  </div>
                )}
                
                {!hasSelections && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={productImage}
                      alt="Product preview"
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="w-[600px] h-[400px] flex items-center justify-center bg-muted rounded-lg">
                <p className="text-muted-foreground">Upload a product to begin</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Card className="m-4 p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-muted-foreground" />
              <span className="text-[14px] font-semibold text-foreground">Layers</span>
            </div>
          </div>
          <p className="text-[12px] text-muted-foreground mb-3">
            Control which elements appear in your ad. Click the eye icon to show/hide layers.
          </p>
          {layers.map((layer) => (
            <div
              key={layer.id}
              className="flex items-center justify-between p-2 rounded-md hover-elevate transition-all cursor-pointer"
              onClick={() => toggleLayer(layer.id)}
              data-testid={`layer-${layer.id}`}
            >
              <span className={`text-[14px] transition-all ${layer.visible ? 'text-foreground' : 'text-muted-foreground opacity-60 line-through'}`}>
                {layer.name}
              </span>
              <Button
                size="icon"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLayer(layer.id);
                }}
                data-testid={`button-toggle-layer-${layer.id}`}
              >
                {layer.visible ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
