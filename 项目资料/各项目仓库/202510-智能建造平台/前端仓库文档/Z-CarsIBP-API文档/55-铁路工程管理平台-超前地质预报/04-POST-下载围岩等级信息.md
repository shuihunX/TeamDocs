# 下载围岩等级信息

**接口地址**：`/znjz/ibp-service/api/geological/forecasting/getSurroundingRockInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：下载围岩等级信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| siteID | 工点ID | body | true | string | string |
| startdate | 开始时间,yyyy-MM-dd格式 | body | true | string | string |
| enddate | 结束时间,yyyy-MM-dd格式 | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSurroundingRockVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SurroundingRockVo |
| └─ id | 数据ID | string | string |
| └─ siteid | 工点id | string | string |
| └─ startmail | 开始里程 | string | string |
| └─ endmail | 结束里程 | string | string |
| └─ risklevel | 围岩等级 | string | string |
| └─ userflag | 删除标志,0,在用 1，删除 | string | string |
| └─ createtime | 上传时间 | string | string |
| └─ updatetime | 修改时间 | string | string |
| └─ dkname | 里程前缀 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 数据ID
      "siteid": "", // 工点id
      "startmail": "", // 开始里程
      "endmail": "", // 结束里程
      "risklevel": "", // 围岩等级
      "userflag": "", // 删除标志,0,在用 1，删除
      "createtime": "", // 上传时间
      "updatetime": "", // 修改时间
      "dkname": "" // 里程前缀
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-超前地质预报>)
