# 微信服务号回调地址校验

**接口地址**：`/znjz/ibp-service/api/official/callback`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`text/plain`

**接口描述**：微信公众平台配置消息服务器URL时调用。

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| signature | 微信签名 | query | true | string | string |
| timestamp | 时间戳 | query | true | string | string |
| nonce | 随机串 | query | true | string | string |
| echostr | 随机字符串 | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK（text/plain） | string |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| string |  | string | string |

**响应示例**：

```json
""
```

[返回目录](<../目录.md#tag-微信服务号回调>)
