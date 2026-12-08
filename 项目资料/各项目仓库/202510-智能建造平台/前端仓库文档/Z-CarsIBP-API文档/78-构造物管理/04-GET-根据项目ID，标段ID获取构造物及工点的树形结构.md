# 根据项目ID，标段ID获取构造物及工点的树形结构

**接口地址**：`/znjz/ibp-service/api/build/buildSiteTree`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID，标段ID获取构造物及工点的树形结构

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| sectionId |  | query | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListBuildSiteTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | BuildSiteTreeVO |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ tunnelId | 隧道ID | integer(int64) | integer(int64) |
| └─ tunnelName | 隧道名称 | string | string |
| └─ children |  | array | SiteTreeVO |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ tunnelId | 隧道ID | integer(int64) | integer(int64) |
| │ └─ siteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ siteName | 工点名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": 0, // 项目ID
      "projectName": "", // 项目名称
      "sectionId": 0, // 标段ID
      "sectionName": "", // 标段名称
      "tunnelId": 0, // 隧道ID
      "tunnelName": "", // 隧道名称
      "children": [
        {
          "projectId": 0, // 项目ID
          "sectionId": 0, // 标段ID
          "tunnelId": 0, // 隧道ID
          "siteId": 0, // 工点ID
          "siteName": "" // 工点名称
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-构造物管理>)
