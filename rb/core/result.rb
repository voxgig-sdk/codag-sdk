# Codag SDK result

require_relative '../utility/struct/voxgig_struct'

class CodagResult
  attr_accessor :ok, :status, :status_text, :headers, :body, :text, :err, :resdata, :resmatch,
                :paging, :streaming, :stream

  def initialize(resmap = {})
    resmap ||= {}
    @ok = CodagStruct.getprop(resmap, "ok") == true
    s = CodagStruct.getprop(resmap, "status")
    @status = s.is_a?(Numeric) ? s.to_i : -1
    st = CodagStruct.getprop(resmap, "statusText")
    @status_text = st.is_a?(String) ? st : ""
    h = CodagStruct.getprop(resmap, "headers")
    @headers = h.is_a?(Hash) ? h : {}
    @body = CodagStruct.getprop(resmap, "body")
    # The body verbatim, where the transport read it as text.
    @text = CodagStruct.getprop(resmap, "text")
    @err = CodagStruct.getprop(resmap, "err")
    @resdata = CodagStruct.getprop(resmap, "resdata")
    rm = CodagStruct.getprop(resmap, "resmatch")
    @resmatch = rm.is_a?(Hash) ? rm : nil
  end
end
