# 重点关注分页查询(处置状态支持多选)

**接口地址**：`/znjz/ibp-service/api/zndx/selectFocusOnByPageV2`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：重点关注分页查询

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| id | id | body | false | string | string |
| system | 系统简称 | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| projectId | 项目ID | body | false | string | string |
| siteId | 工点Id | body | false | string | string |
| message | 报警消息 示例: 良屋隧道进口DK375+674.00-DK375+674.00 锚杆施工异常，请及时关注 | body | false | string | string |
| warningLevel | 报警等级:1.通知工点 2.通知标段 3.通知建设单位 (逗号隔开) | body | false | string | string |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| link | 页面链接 | body | false | string | string |
| isResolved | 是否解决 0未处置 1已处置 2已解除 3仅通知 (逗号隔开，支持多选；为空则不限) | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultFocusOnUploadingVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultFocusOnUploadingVO | PageResultFocusOnUploadingVO |
| └─ records | 数据列表 | array | FocusOnUploadingVO |
| │ └─ id | id | string | string |
| │ └─ system | 系统简称 | string | string |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ siteId | 工点Id | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ message | 报警消息 示例: 良屋隧道进口DK375+674.00-DK375+674.00 锚杆施工异常，请及时关注 | string | string |
| │ └─ warningLevel | 报警等级:1.通知工点 2.通知标段 3.通知建设单位 | integer(int32) | integer(int32) |
| │ └─ warningTime | 报警时间 | string(date-time) | string(date-time) |
| │ └─ link | 页面链接 | string | string |
| │ └─ isResolved | 是否解决 0未解决 1已解决 | integer(int32) | integer(int32) |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "id": "", // id
        "system": "", // 系统简称
        "sectionId": 0, // 标段ID
        "projectId": 0, // 项目ID
        "siteId": 0, // 工点Id
        "sectionName": "", // 标段名称
        "message": "", // 报警消息 示例: 良屋隧道进口DK375+674.00-DK375+674.00 锚杆施工异常，请及时关注
        "warningLevel": 0, // 报警等级:1.通知工点 2.通知标段 3.通知建设单位
        "warningTime": "", // 报警时间
        "link": "", // 页面链接
        "isResolved": 0 // 是否解决 0未解决 1已解决
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
