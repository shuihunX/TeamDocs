# 短信发送

**接口地址**：`/znjz/ibp-service/api/SMS/SmsSending`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：短信发送

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| phoneNumber | 电话号码（SM4加密明文，多个用逗号分隔） | body | false | string | string |
| userIds | 用户ID（多个用逗号分隔，DATAL_USER的id） | body | false | string | string |
| massageData | 短信内容 | body | false | string | string |
| channelType | 渠道类型：1手机号 2用户ID | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultString |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": ""
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道衬砌防脱空>)
