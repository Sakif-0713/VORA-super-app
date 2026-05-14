/**
 * VORA GPU Detection Utility
 * Measures client-side capabilities to estimate mining hashrate.
 */

export interface GPUStats {
  vendor: string;
  renderer: string;
  score: number; // 0-100 normalized score
  tier: 'low' | 'medium' | 'high' | 'ultra' | 'none';
  hashRate: number; // MH/s estimate
}

export async function detectGPU(): Promise<GPUStats> {
  if (typeof window === 'undefined') {
    return { vendor: 'unknown', renderer: 'unknown', score: 0, tier: 'none', hashRate: 0 };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as any;
    
    if (!gl) {
      return { vendor: 'software', renderer: 'software', score: 5, tier: 'low', hashRate: 0.1 };
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const vendor = debugInfo ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) : 'Unknown';
    const renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : 'Unknown';

    // Heuristic scoring based on renderer string
    let score = 20; // Base score
    
    const rLower = renderer.toLowerCase();
    if (rLower.includes('nvidia') || rLower.includes('rtx')) {
      score = 70;
      if (rLower.includes('30') || rLower.includes('40') || rLower.includes('50')) score = 90;
    } else if (rLower.includes('amd') || rLower.includes('radeon')) {
      score = 60;
    } else if (rLower.includes('apple') || rLower.includes('m1') || rLower.includes('m2') || rLower.includes('m3')) {
      score = 75;
    } else if (rLower.includes('intel') || rLower.includes('uhd') || rLower.includes('iris')) {
      score = 30;
    }

    // Tier mapping
    let tier: GPUStats['tier'] = 'low';
    if (score >= 90) tier = 'ultra';
    else if (score >= 70) tier = 'high';
    else if (score >= 40) tier = 'medium';

    // Hashrate estimate (purely for UI feedback in this phase)
    const hashRate = (score / 10) * (1 + Math.random() * 0.1);

    return {
      vendor,
      renderer,
      score,
      tier,
      hashRate
    };
  } catch (e) {
    console.error("GPU Detection failed", e);
    return { vendor: 'error', renderer: 'error', score: 0, tier: 'none', hashRate: 0 };
  }
}
