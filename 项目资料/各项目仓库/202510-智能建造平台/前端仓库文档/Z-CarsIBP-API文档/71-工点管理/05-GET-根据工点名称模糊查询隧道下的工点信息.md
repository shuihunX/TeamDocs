# 根据工点名称模糊查询隧道下的工点信息

**接口地址**：`/znjz/ibp-service/api/site/buildIdList`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据工点名称模糊查询隧道下的工点信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |
| siteName |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSiteInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SiteInfoVO |
| └─ id |  | integer(int64) | integer(int64) |
| └─ siteName |  | string | string |
| └─ projectId |  | integer(int64) | integer(int64) |
| └─ sectionId |  | integer(int64) | integer(int64) |
| └─ areaId |  | integer(int64) | integer(int64) |
| └─ buildId |  | integer(int64) | integer(int64) |
| └─ startMileage |  | string | string |
| └─ stopMileage |  | string | string |
| └─ centerDistance |  | string | string |
| └─ length |  | string | string |
| └─ description |  | string | string |
| └─ majorType |  | string | string |
| └─ majorTypeName |  | string | string |
| └─ bridgeType |  | string | string |
| └─ priority |  | string | string |
| └─ code |  | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0,
      "siteName": "",
      "projectId": 0,
      "sectionId": 0,
      "areaId": 0,
      "buildId": 0,
      "startMileage": "",
      "stopMileage": "",
      "centerDistance": "",
      "length": "",
      "description": "",
      "majorType": "",
      "majorTypeName": "",
      "bridgeType": "",
      "priority": "",
      "code": ""
    }
  ]
}
```

[返回目录](<../目录.md#tag-工点管理>)
