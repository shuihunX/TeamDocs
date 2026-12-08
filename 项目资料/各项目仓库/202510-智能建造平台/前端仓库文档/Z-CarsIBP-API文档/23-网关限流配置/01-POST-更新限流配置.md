# 更新限流配置

**接口地址**：`/znjz/ibp-service/api/rate-limit/update`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：更新限流配置

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 主键ID（更新时必填） | body | false | integer(int64) | integer(int64) |
| apiPath | 接口路径 | body | true | string | string |
| limitType | 限流类型：IP / USER / GLOBAL | body | true | string | string |
| limitCount | 限流次数 | body | true | integer(int32) | integer(int32) |
| limitPeriod | 限流周期（秒） | body | true | integer(int32) | integer(int32) |
| status | 状态：1-启用 0-禁用 | body | false | integer(int32) | integer(int32) |
| remark | 备注 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultRateLimitVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 限流配置VO | RateLimitVO | RateLimitVO |
| └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ apiPath | 接口路径 | string | string |
| └─ limitType | 限流类型：IP / USER / GLOBAL | string | string |
| └─ limitCount | 限流次数 | integer(int32) | integer(int32) |
| └─ limitPeriod | 限流周期（秒） | integer(int32) | integer(int32) |
| └─ status | 状态：1-启用 0-禁用 | integer(int32) | integer(int32) |
| └─ remark | 备注 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 限流配置VO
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
}
```

[返回目录](<../目录.md#tag-网关限流配置>)
