export const processArtifactData = (content: string | any): any => {
  // If content is already an object, return it as is
  if (typeof content !== "string") {
    return content;
  }

  try {
    // Find the first { and last }
    const jsonStartIndex = content.indexOf("{");
    const jsonEndIndex = content.lastIndexOf("}") + 1;

    if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
      // Extract JSON string
      const jsonString = content.substring(jsonStartIndex, jsonEndIndex);

      // Clean the string of any control characters
      const sanitizedString = jsonString.replace(
        /[\u0000-\u001F\u007F-\u009F]/g,
        ""
      );

      // Parse the sanitized JSON
      return JSON.parse(sanitizedString);
    }

    // If no JSON found, return the original content
    return content;
  } catch (error) {
    console.error("Error processing artifact data:", error);
    // If parsing fails, return the original content
    return content;
  }
};