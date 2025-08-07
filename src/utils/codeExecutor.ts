import type { ExecutionResult, BuildError } from '../types';

export class CodeExecutor {
  async execute(code: string): Promise<ExecutionResult> {
    const errors: BuildError[] = [];
    
    try {
      // Basic syntax validation
      this.validateHTML(code, errors);
      
      // Return the code as-is for HTML files, or wrap other content
      const html = this.processCode(code);
      
      return {
        html,
        errors
      };
    } catch (error) {
      errors.push({
        line: 1,
        column: 1,
        message: error instanceof Error ? error.message : 'Execution failed',
        severity: 'error'
      });
      
      return {
        html: '',
        errors
      };
    }
  }

  private validateHTML(code: string, errors: BuildError[]): void {
    // Basic HTML validation
    const openTags = code.match(/<[^/][^>]*>/g) || [];
    const closeTags = code.match(/<\/[^>]*>/g) || [];
    
    // Check for basic structure
    if (!code.includes('<!DOCTYPE') && !code.includes('<html')) {
      // If it's not a complete HTML document, that's okay
    }
    
    // Check for unclosed script tags
    const scriptOpens = (code.match(/<script[^>]*>/g) || []).length;
    const scriptCloses = (code.match(/<\/script>/g) || []).length;
    
    if (scriptOpens !== scriptCloses) {
      errors.push({
        line: 1,
        column: 1,
        message: 'Unclosed script tag detected',
        severity: 'warning'
      });
    }
  }

  private processCode(code: string): string {
    // If it's already a complete HTML document, return as-is
    if (code.trim().toLowerCase().startsWith('<!doctype') || 
        code.trim().toLowerCase().startsWith('<html')) {
      return code;
    }
    
    // If it's just HTML content, wrap it in a basic document
    if (code.includes('<') && code.includes('>')) {
      return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
    </style>
</head>
<body>
    ${code}
</body>
</html>`;
    }
    
    // If it's plain text, wrap it in a simple HTML structure
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; white-space: pre-wrap; }
    </style>
</head>
<body>
    ${code}
</body>
</html>`;
  }
}