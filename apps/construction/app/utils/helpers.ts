import * as utf8 from "utf8";
export function replaceAsteriskInAnchor(inputString: string): string {
  // to match an anchor tag with asterisk inside
  const regex = /<a [^>]*>.*?<\/a>/g;
  // Check if the inputString contains an anchor tag with asterisk and replace it
  const replacedString = inputString.replace(regex, (match) => {
    // Replace asterisk inside the anchor tag with &ast;
    return match.replace(/\*/g, "&ast;");
  });
  return replacedString;
}

export const encodeParam = (param: any): string => {
  if (!param || typeof param !== "string") {
    return "";
  }
  return utf8.encode(param);
};