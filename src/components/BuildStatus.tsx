import React from 'react';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import type { BuildError } from '../types';

interface BuildStatusProps {
  isBuilding: boolean;
  errors: BuildError[];
}

export const BuildStatus: React.FC<BuildStatusProps> = ({ isBuilding, errors }) => {
  if (isBuilding) {
    return (
      <div className="flex items-center gap-2 text-blue-400">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm">Building...</span>
      </div>
    );
  }

  if (errors.length > 0) {
    const errorCount = errors.filter(e => e.severity === 'error').length;
    const warningCount = errors.filter(e => e.severity === 'warning').length;

    return (
      <div className="flex items-center gap-2 text-red-400">
        <AlertCircle className="w-4 h-4" />
        <span className="text-sm">
          {errorCount > 0 && `${errorCount} error${errorCount !== 1 ? 's' : ''}`}
          {errorCount > 0 && warningCount > 0 && ', '}
          {warningCount > 0 && `${warningCount} warning${warningCount !== 1 ? 's' : ''}`}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-green-400">
      <CheckCircle className="w-4 h-4" />
      <span className="text-sm">Ready</span>
    </div>
  );
};