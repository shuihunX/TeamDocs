# 获取在线统计概览

**接口地址**：`/znjz/ibp-service/api/auth/online/stats`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：返回在线人数、今日访问人数、今日访问次数

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultOnlineStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 在线统计概览 | OnlineStatsVO | OnlineStatsVO |
| └─ onlineCount | 在线人数 | integer(int32) | integer(int32) |
| └─ todayVisitCount | 今日访问人数（去重） | integer(int64) | integer(int64) |
| └─ todayVisitTimes | 今日访问次数 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 在线统计概览
    "onlineCount": 0, // 在线人数
    "todayVisitCount": 0, // 今日访问人数（去重）
    "todayVisitTimes": 0 // 今日访问次数
  }
}
```

[返回目录](<../目录.md#tag-在线用户管理>)
