import type { Plugin } from 'vite';

export function figmaAssetsPlugin(): Plugin {
  // Map of asset hashes to Unsplash image URLs
  const assetMap: Record<string, string> = {
    '704a5441348850b4118469daba76280da81a8ad3.png': 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&h=1286&fit=crop&q=90',
    '87acb032a2cb2527fcd09d661c67f114e43ec68e.png': 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=600&fit=crop&q=90',
    '180b7121a7d247b522af6bbf4951a5a99d6a8ab9.png': 'https://images.unsplash.com/photo-1599094622740-de8e40654fdb?w=420&h=212&fit=crop&q=90',
    'c3c03bbd97112f9d1a13da8b97f3a81a3a6d816a.png': 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=420&h=212&fit=crop&q=90',
    '7f3152b85df5568a08865dff13b9149ee36c38f5.png': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=420&h=212&fit=crop&q=90',
    'f4f517be65d28e801b4352cd695e86deac9163d8.png': 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=670&h=782&fit=crop&q=90',
    '72c72533fd94358d5f86e2864d33f3740c0cf15c.png': 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=341&h=227&fit=crop&q=90',
  };
  
  return {
    name: 'vite-plugin-figma-assets',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return id;
      }
    },
    load(id) {
      if (id.startsWith('figma:asset/')) {
        // Extract the asset filename from the import
        const assetFile = id.replace('figma:asset/', '');
        
        // Use mapped URL if available, otherwise use placeholder
        const imageUrl = assetMap[assetFile] || 
          `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop&q=90`;
        
        return `export default "${imageUrl}";`;
      }
    },
  };
}