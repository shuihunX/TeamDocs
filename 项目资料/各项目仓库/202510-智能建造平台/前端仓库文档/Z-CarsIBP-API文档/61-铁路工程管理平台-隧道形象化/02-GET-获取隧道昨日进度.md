# 获取隧道昨日进度

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/yesterdayCountByCondition`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取隧道昨日进度

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionIds | 标段id串，以逗号相连 | query | false | string | string |
| currentDate | 当前日期，格式：yyyy-MM-dd | query | false | string | string |
| gdType | 工点类型串，以逗号相连 | query | false | string | string |
| gdStatus | 工点状态 0未开工，1建设中，2已完工 | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTunnelYesterdayProgressVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TunnelYesterdayProgressVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ ecFootage | 昨日二衬进尺 | integer(int32) | integer(int32) |
| └─ gdLength | 工点长度 分米 | integer(int32) | integer(int32) |
| └─ gdType | 工点类型 | integer(int32) | integer(int32) |
| └─ gongdianName | 工点名称 | string | string |
| └─ rgdid | 工点id | string | string |
| └─ rtid | 隧道id | string | string |
| └─ sectionId | 标段id | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ sjkgDate | 实际开工日期 | string(date-time) | string(date-time) |
| └─ statusFlag | 施工状态 0未开工 1建设中 2完工 | integer(int32) | integer(int32) |
| └─ tunnelName | 隧道名称 | string | string |
| └─ wyAct | 围岩等级 | integer(int32) | integer(int32) |
| └─ yesterjc | 昨日掌子面进尺 | string | string |
| └─ ygFootage | 昨日仰拱进尺 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 主键ID
      "ecFootage": 0, // 昨日二衬进尺
      "gdLength": 0, // 工点长度 分米
      "gdType": 0, // 工点类型
      "gongdianName": "", // 工点名称
      "rgdid": "", // 工点id
      "rtid": "", // 隧道id
      "sectionId": "", // 标段id
      "sectionName": "", // 标段名称
      "sjkgDate": "", // 实际开工日期
      "statusFlag": 0, // 施工状态 0未开工 1建设中 2完工
      "tunnelName": "", // 隧道名称
      "wyAct": 0, // 围岩等级
      "yesterjc": "", // 昨日掌子面进尺
      "ygFootage": 0 // 昨日仰拱进尺
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
