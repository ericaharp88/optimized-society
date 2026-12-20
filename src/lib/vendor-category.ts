export function isPeptideVendor(vendor: { tags: string[] }): boolean {
  return !vendor.tags.some(tag => {
    const value = tag.toLowerCase();
    return value.includes('skin') || ['supplements', 'clothes', 'telehealth'].includes(value);
  });
}