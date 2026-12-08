# 重点关注上传

**接口地址**：`/znjz/ibp-service/api/zndx/focusOnUploading`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：重点关注上传

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| body |  | body | true | array | FocusOnUploadingDTO |
| └─ id | id |  | true | string | string |
| └─ system | 系统简称 |  | true | string | string |
| └─ siteId | 工点Id |  | true | string | string |
| └─ message | 报警消息 示例: 良屋隧道进口DK375+674.00-DK375+674.00 锚杆施工异常，请及时关注 |  | false | string | string |
| └─ warningLevel | 报警等级:1.通知工点 2.通知标段 3.通知建设单位 |  | false | integer(int32) | integer(int32) |
| └─ warningType | 报警类型，具体看字典 |  | false | string | string |
| └─ warningTime | 报警时间 |  | false | string(date-time) | string(date-time) |
| └─ link | 页面链接 |  | false | string | string |
| └─ isResolved | 是否解决 0未处置 1已处置 2已解除 3仅通知 |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultBoolean |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": false
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
