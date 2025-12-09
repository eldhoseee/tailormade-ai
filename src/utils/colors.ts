export const extractDominantColor = (imageSrc: string): Promise<string> => {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.src = imageSrc;

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                resolve('#D4AF37'); // Default gold
                return;
            }

            canvas.width = 1;
            canvas.height = 1;

            // Draw image to 1x1 canvas to prompt browser to average colors
            // Or better, sample the center
            ctx.drawImage(img, 0, 0, 1, 1);

            const p = ctx.getImageData(0, 0, 1, 1).data;
            const hex = "#" + ("000000" + rgbToHex(p[0], p[1], p[2])).slice(-6);
            resolve(hex);
        };

        img.onerror = () => resolve('#D4AF37');
    });
};

function rgbToHex(r: number, g: number, b: number) {
    if (r > 255 || g > 255 || b > 255)
        throw "Invalid color component";
    return ((r << 16) | (g << 8) | b).toString(16);
}
