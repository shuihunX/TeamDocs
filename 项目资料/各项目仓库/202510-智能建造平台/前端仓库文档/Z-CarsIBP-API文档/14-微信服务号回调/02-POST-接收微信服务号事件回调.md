# 接收微信服务号事件回调

**接口地址**：`/znjz/ibp-service/api/official/callback`

**请求方式**：`POST`

**请求数据类型**：`text/xml、application/xml、*/*`

**响应数据类型**：`text/plain`

**接口描述**：接收关注事件并尝试根据unionId自动绑定平台账号。

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| signature | 微信签名 | query | true | string | string |
| timestamp | 时间戳 | query | true | string | string |
| nonce | 随机串 | query | true | string | string |
| body |  | body | false | string | string |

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
