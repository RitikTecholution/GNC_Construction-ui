/**
 * Format a date string to MM-DD-YYYY format.
 * 
 * @param {string} dateStr - The date string to be formatted.
 * 
 * @returns {string|null} The formatted date string, or null if the input is invalid.
 */
export function formatDate(dateStr: string): string | null {
    if (!dateStr) return null;
  
    // 1️⃣ If already in MM-DD-YYYY → return directly
    const ddmmyyyyRegex = /^\d{2}-\d{2}-\d{4}$/;
    if (ddmmyyyyRegex.test(dateStr)) {
      return dateStr;
    }
  
    // 2️⃣ Try parsing ISO or other formats
    const parsedDate = new Date(dateStr);
    if (isNaN(parsedDate.getTime())) {
      return null; // invalid date
    }
  
    // 3️⃣ Convert to DD-MM-YYYY
    const dd = String(parsedDate.getDate()).padStart(2, "0");
    const mm = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const yyyy = parsedDate.getFullYear();
  
    return `${mm}-${dd}-${yyyy}`;
  }
  