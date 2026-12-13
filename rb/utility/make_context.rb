# Codag SDK utility: make_context
require_relative '../core/context'
module CodagUtilities
  # @param ctxmap [Hash]
  # @param basectx [CodagContext, nil]
  # @return [CodagContext]
  MakeContext = ->(ctxmap, basectx) {
    CodagContext.new(ctxmap, basectx)
  }
end
