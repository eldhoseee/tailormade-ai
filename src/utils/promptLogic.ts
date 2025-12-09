
export const generateColorMappedPrompt = (style: string, color1: string, color2: string, variationIndex: number): string => {
    // 1. Clean the style string to basic category
    const styleLower = style.toLowerCase();

    // 2. Define structural splits based on garment type
    // This gives the AI a "Reason" to use both colors

    // Strategy A: Top/Bottom Split (for two-piece outfits)
    // Strategy B: Body/Border Split (for sarees/gowns)
    // Strategy C: Fabric/Embroidery Split (for detailed single-piece)

    const isSaree = styleLower.includes('saree');
    const isLehenga = styleLower.includes('lehenga') || styleLower.includes('skirt');
    const isSuit = styleLower.includes('kurti') || styleLower.includes('salwar') || styleLower.includes('pants');

    // Rotate strategies based on index to give variety
    const strategy = variationIndex % 3;

    if (isSaree) {
        if (strategy === 0) return `a ${color1} saree with a contrasting ${color2} blouse and ${color2} borders`;
        if (strategy === 1) return `a ${color2} saree with heavy ${color1} embroidery and a ${color1} blouse`;
        return `a dual-tone saree featuring ${color1} pleats and a ${color2} pallu (upper drape)`;
    }

    if (isLehenga) {
        if (strategy === 0) return `a voluminous ${color1} lehenga skirt paired with a ${color2} designer blouse`;
        if (strategy === 1) return `a ${color2} lehenga with a contrasting ${color1} dupatta (scarf)`;
        return `a fusion lehenga set mixing ${color1} and ${color2} panels`;
    }

    if (isSuit) {
        if (strategy === 0) return `a ${color1} straight kurti worn with ${color2} palazzo pants`;
        if (strategy === 1) return `a ${color2} anarkali suit with a ${color1} dupatta`;
        return `a modern ${color1} tunic with color-blocked ${color2} sleeves and hem`;
    }

    // Fallback / General dress
    if (strategy === 0) return `a ${color1} dress with a prominent ${color2} belt and ${color2} neckline`;
    if (strategy === 1) return `a ${color2} outcome with ${color1} floral patterns and borders`;
    return `a color-blocked outfit: upper half in ${color1}, lower half in ${color2}`;
};
