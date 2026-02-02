/**
 * Adds a watermark to the HTML content for free users
 */
export const addWatermark = (html: string): string => {
    const watermarkStyle = `
    <style>
      .watermark {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(-45deg);
        font-size: 72px;
        font-weight: bold;
        color: rgba(200, 200, 200, 0.15);
        z-index: 9999;
        pointer-events: none;
        white-space: nowrap;
        user-select: none;
      }
    </style>
  `;

    const watermarkElement = `
    <div class="watermark">RESUME BUILDER FREE</div>
  `;

    // Insert watermark style in head and element in body
    const htmlWithWatermark = html
        .replace('</head>', `${watermarkStyle}</head>`)
        .replace('<body>', `<body>${watermarkElement}`);

    return htmlWithWatermark;
};
