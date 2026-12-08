# 分页查询应用列表

**接口地址**：`/znjz/ibp-service/api/application/page`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询应用列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| appId |  | body | false | string | string |
| appName |  | body | false | string | string |
| status |  | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultApplicationVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultApplicationVO | PageResultApplicationVO |
| └─ records | 数据列表 | array | ApplicationVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 应用ID | integer(int64) | integer(int64) |
| │ └─ appName | 应用名称 | string | string |
| │ └─ appId | 应用标识（appId） | string | string |
| │ └─ appSecret | 应用密钥（appSecret） | string | string |
| │ └─ status | 状态（0-禁用，1-启用） | integer(int32) | integer(int32) |
| │ └─ isOwned | 是否自身应用 | integer(int32) | integer(int32) |
| │ └─ ipWhitelist | IP白名单(逗号分隔) | string | string |
| │ └─ regionBlacklist | 地区白名单(逗号分隔，为空则不限制地区，有值则只允许配置地区访问) | string | string |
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
        "createTime": "", // 创建时间
        "updateTime": "", // 修改时间
        "id": 0, // 应用ID
        "appName": "", // 应用名称
        "appId": "", // 应用标识（appId）
        "appSecret": "", // 应用密钥（appSecret）
        "status": 0, // 状态（0-禁用，1-启用）
        "isOwned": 0, // 是否自身应用
        "ipWhitelist": "", // IP白名单(逗号分隔)
        "regionBlacklist": "" // 地区白名单(逗号分隔，为空则不限制地区，有值则只允许配置地区访问)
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

[返回目录](<../目录.md#tag-程序应用>)
