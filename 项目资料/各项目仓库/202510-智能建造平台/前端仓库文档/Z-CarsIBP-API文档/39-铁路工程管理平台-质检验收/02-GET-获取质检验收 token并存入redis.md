# 获取质检验收 token并存入redis

**接口地址**：`/znjz/ibp-service/api/quality/inspection/getToken`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：token没有返回,后端自动调用,有效期为半小时

**请求参数**：

无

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

[返回目录](<../目录.md#tag-铁路工程管理平台-质检验收>)
