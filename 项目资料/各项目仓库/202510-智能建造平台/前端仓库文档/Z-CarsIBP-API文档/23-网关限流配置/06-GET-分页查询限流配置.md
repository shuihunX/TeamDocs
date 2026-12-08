# 分页查询限流配置

**接口地址**：`/znjz/ibp-service/api/rate-limit/page`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：分页查询限流配置

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| query |  | query | true | RateLimitPageQuery | RateLimitPageQuery |
| └─ pageNum | 页码，从1开始 |  | false | integer(int32) | integer(int32) |
| └─ pageSize | 每页数量 |  | false | integer(int32) | integer(int32) |
| └─ orderBy | 排序字段 |  | false | string | string |
| └─ isAsc | 是否升序排序 |  | false | boolean | boolean |
| └─ apiPath |  |  | false | string | string |
| └─ limitType |  |  | false | string | string |
| └─ status |  |  | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultRateLimitVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultRateLimitVO | PageResultRateLimitVO |
| └─ records | 数据列表 | array | RateLimitVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ apiPath | 接口路径 | string | string |
| │ └─ limitType | 限流类型：IP / USER / GLOBAL | string | string |
| │ └─ limitCount | 限流次数 | integer(int32) | integer(int32) |
| │ └─ limitPeriod | 限流周期（秒） | integer(int32) | integer(int32) |
| │ └─ status | 状态：1-启用 0-禁用 | integer(int32) | integer(int32) |
| │ └─ remark | 备注 | string | string |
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
        "id": 0, // 主键ID
        "apiPath": "", // 接口路径
        "limitType": "", // 限流类型：IP / USER / GLOBAL
        "limitCount": 0, // 限流次数
        "limitPeriod": 0, // 限流周期（秒）
        "status": 0, // 状态：1-启用 0-禁用
        "remark": "" // 备注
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

[返回目录](<../目录.md#tag-网关限流配置>)
