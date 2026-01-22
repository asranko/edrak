
// ============================================================================
// DIGITAL INGESTION UNIT (DIU)
// معالج البيانات الضخمة (Client-Side)
// ============================================================================

declare const pdfjsLib: any;
declare const mammoth: any;

export interface ProcessedFile {
    name: string;
    type: string;
    content: string;
    size: number;
    tokenEstimate: number;
}

export const processFile = async (file: File): Promise<ProcessedFile> => {
    const fileType = file.name.split('.').pop()?.toLowerCase();
    let content = "";

    try {
        switch (fileType) {
            case 'pdf':
                content = await parsePDF(file);
                break;
            case 'docx':
                content = await parseDOCX(file);
                break;
            case 'txt':
            case 'md':
            case 'json':
            case 'sql':
            case 'csv':
            case 'js':
            case 'ts':
            case 'py':
                content = await parseText(file);
                break;
            default:
                throw new Error(`Unsupported file type: .${fileType}`);
        }

        // Basic Token Estimate (Arabic/English mix average ~4 chars per token)
        const tokenEstimate = Math.ceil(content.length / 4);

        return {
            name: file.name,
            type: fileType || 'unknown',
            content: content,
            size: file.size,
            tokenEstimate
        };

    } catch (error) {
        console.error("DIU Extraction Failed:", error);
        throw new Error(`Failed to ingest file: ${error.message}`);
    }
};

// --- PDF Parser (Deep Scan) ---
const parsePDF = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = "";
    // Limit page processing to avoid browser crash on 500+ pages if memory is low
    // But Gemini 1.5 Pro can handle huge context, so we try to get it all.
    const maxPages = pdf.numPages; 

    for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(' ');
        fullText += `--- Page ${i} ---\n${pageText}\n\n`;
    }
    
    return fullText;
};

// --- DOCX Parser (Mammoth Engine) ---
const parseDOCX = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer: arrayBuffer });
    return result.value;
};

// --- Raw Text Parser ---
const parseText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = (e) => reject(e);
        reader.readAsText(file);
    });
};
