/**
 * 统一响应结构类
 */
class Response {
  /**
   * @param {number} code - 业务状态码 (0表示成功，其他表示异常)
   * @param {string} message - 响应消息
   * @param {any} data - 业务数据
   */
  constructor({ code, message = '', data = null }) {
    this.code = code
    this.message = message
    this.data = data
  }

  /**
   * 成功响应
   * @param {any} data - 业务数据
   * @param {string} message - 成功提示，默认'操作成功'
   * @returns {Response}
   */
  static success(data, message = '请求成功') {
    return new Response(200, message, data)
  }

  /**
   * 失败响应
   * @param {number} code - 错误码
   * @param {string} message - 错误信息
   * @returns {Response}
   */
  static fail(code, message = '请求失败') {
    return new Response(code, message, null)
  }

  /**
   * 未授权 (401)
   * @param {string} message
   * @returns {Response}
   */
  static unauthorized(message = '未登录或Token失效') {
    return new Response(401, message, null)
  }

  /**
   * 禁止访问 (403)
   * @param {string} message
   * @returns {Response}
   */
  static forbidden(message = '无权访问') {
    return new Response(403, message, null)
  }
}

module.exports = Response
