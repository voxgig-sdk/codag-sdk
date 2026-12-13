# Codag SDK utility: prepare_path
require_relative 'struct/voxgig_struct'
module CodagUtilities
  # @param ctx [CodagContext]
  # @return [String]
  PreparePath = ->(ctx) {
    point = ctx.point
    parts = []
    if point
      p = CodagStruct.getprop(point, "parts")
      parts = p if p.is_a?(Array)
    end
    CodagStruct.join(parts, "/", true)
  }
end
