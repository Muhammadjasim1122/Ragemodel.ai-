function AIOutput({ output }) {
  if (!output) return null

  // Check if output is a structured object
  const isStructured = typeof output === 'object' && output !== null && output.status;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'correct':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'wrong':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'repeated':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'missing':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'irrelevant':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  return (
    <div className="mt-8 pt-8 border-t border-gray-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        AI Analysis
      </h2>
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[200px]">
        {isStructured ? (
          <div className="space-y-4">
            {/* Status Badge */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(output.status)}`}>
                {output.status?.toUpperCase() || 'UNKNOWN'}
              </span>
              {output.confidence !== undefined && (
                <span className="text-sm text-gray-600">
                  (Confidence: {(output.confidence * 100).toFixed(0)}%)
                </span>
              )}
            </div>

            {/* Reason */}
            {output.reason && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Reason:</h3>
                <p className="text-gray-700 text-sm">{output.reason}</p>
              </div>
            )}

            {/* Details */}
            {output.details && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Details:</h3>
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{output.details}</p>
              </div>
            )}

            {/* Suggestions */}
            {output.suggestions && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Suggestions:</h3>
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{output.suggestions}</p>
              </div>
            )}

            {/* Raw JSON (for debugging) */}
            {process.env.NODE_ENV === 'development' && (
              <details className="mt-4">
                <summary className="text-xs text-gray-500 cursor-pointer">View Raw JSON</summary>
                <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto">
                  {JSON.stringify(output, null, 2)}
                </pre>
              </details>
            )}
          </div>
        ) : (
          // Fallback for text response
          <pre className="whitespace-pre-wrap text-gray-700 font-mono text-sm">
            {typeof output === 'string' ? output : JSON.stringify(output, null, 2)}
          </pre>
        )}
      </div>
    </div>
  )
}

export default AIOutput

