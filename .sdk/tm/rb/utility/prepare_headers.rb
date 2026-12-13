# Codag SDK utility: prepare_headers
require_relative 'struct/voxgig_struct'
require_relative 'param'
require_relative 'media'
module CodagUtilities
  # The form style of a cookie parameter: a list repeats the name, a map sends
  # its own keys, and every value is percent-encoded.
  # @param wire [String]
  # @param val [Object]
  # @return [String]
  def self.cookie_pair(wire, val)
    esc = ->(v) { CodagStruct.escurl(CodagStruct.stringify(v)) }
    pairs = if CodagStruct.islist(val)
      val.map { |item| "#{wire}=#{esc.call(item)}" }
    elsif CodagStruct.ismap(val)
      CodagStruct.keysof(val).map { |key| "#{CodagStruct.escurl(key)}=#{esc.call(val[key])}" }
    else
      ["#{wire}=#{esc.call(val)}"]
    end
    pairs.join("; ")
  end
  # @param ctx [CodagContext]
  # @return [Hash]
  PrepareHeaders = ->(ctx) {
    options = ctx.client.options_map
    headers = CodagStruct.getprop(options, "headers")
    out = headers ? CodagStruct.clone(headers) : {}
    out = {} unless out.is_a?(Hash)
    out = CodagUtilities.media_headers(ctx.point, out)
    # A header argument replaces a default of the same name, whatever its case.
    CodagUtilities.call_args(ctx, "header").each do |_name, orig, val|
      next if val.nil?
      wire = orig.downcase
      out.delete_if { |k, _| k.is_a?(String) && k.downcase == wire }
      out[wire] = CodagStruct.stringify(val)
    end
    # A cookie argument travels in the cookie header, form serialized and
    # percent-encoded, replacing a cookie of the same name among those the
    # caller's headers already send.
    sent = CodagUtilities.call_args(ctx, "cookie").reject { |_name, _orig, val| val.nil? }
    unless sent.empty?
      names = sent.flat_map do |_name, orig, val|
        CodagStruct.ismap(val) ? CodagStruct.keysof(val).map { |k| CodagStruct.escurl(k) } : [orig]
      end
      kept = []
      out.keys.select { |k| k.is_a?(String) && k.downcase == "cookie" }.each do |k|
        given = out.delete(k)
        next unless given.is_a?(String)
        kept.concat(CodagUtilities.cookie_keep(given, names))
      end
      sent.each do |_name, orig, val|
        pair = CodagUtilities.cookie_pair(orig, val)
        kept << pair unless pair.empty?
      end
      out["cookie"] = kept.join("; ") unless kept.empty?
    end
    out
  }

  # The caller's cookie pieces with the named cookies removed: a cookie is one
  # ;-delimited piece, whatever its value holds.
  # @param header [String]
  # @param names [Array<String>]
  # @return [Array<String>]
  def self.cookie_keep(header, names)
    header.split(";").each_with_object([]) do |piece, kept|
      cookie = piece.strip
      kept << cookie unless cookie.empty? || names.include?(cookie.split("=", 2)[0].to_s.strip)
    end
  end
end
