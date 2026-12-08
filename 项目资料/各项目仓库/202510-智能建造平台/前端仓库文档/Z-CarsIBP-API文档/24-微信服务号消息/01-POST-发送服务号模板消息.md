# 发送服务号模板消息

**接口地址**：`/znjz/ibp-service/api/official/message/receive`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：接收服务号模板消息参数，并调用微信模板消息接口发送。

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| openId | 服务号用户openId | body | true | string | string |
| templateId | 微信模板ID | body | true | string | string |
| url | 点击模板消息后跳转的地址 | body | false | string | string |
| businessType | 模板消息业务类型 | body | false | string | string |
| businessId | 模板消息业务ID | body | false | string | string |
| data | 模板消息填充数据，具体结构由推送方和模板约定 | body | false | object | object |
| remark | 备注 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultWechatOfficialMessageReceiveVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 微信服务号模板消息接收结果 | WechatOfficialMessageReceiveVO | WechatOfficialMessageReceiveVO |
| └─ receiveId | 接收编号 | string | string |
| └─ received | 是否已接收 | boolean | boolean |
| └─ sent | 是否已发送到微信服务号 | boolean | boolean |
| └─ openId | 服务号用户openId | string | string |
| └─ templateId | 微信模板ID | string | string |
| └─ wechatMsgId | 微信模板消息发送成功后的msgid | string | string |
| └─ errorCode | 微信返回错误码，发送成功为0 | integer(int32) | integer(int32) |
| └─ errorMsg | 微信返回错误信息 | string | string |
| └─ receiveTime | 接收时间 | string(date-time) | string(date-time) |
| └─ sendTime | 发送时间 | string(date-time) | string(date-time) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 微信服务号模板消息接收结果
    "receiveId": "9f2c1c2f7e8a4f92a1f2d3c4b5a60718", // 接收编号
    "received": true, // 是否已接收
    "sent": true, // 是否已发送到微信服务号
    "openId": "oUpF8uMuAJO_M2pxb1Q9zNjWeS6o", // 服务号用户openId
    "templateId": "xAbCDeFg1234567890", // 微信模板ID
    "wechatMsgId": 200228332, // 微信模板消息发送成功后的msgid
    "errorCode": 0, // 微信返回错误码，发送成功为0
    "errorMsg": "ok", // 微信返回错误信息
    "receiveTime": "", // 接收时间
    "sendTime": "" // 发送时间
  }
}
```

[返回目录](<../目录.md#tag-微信服务号消息>)
