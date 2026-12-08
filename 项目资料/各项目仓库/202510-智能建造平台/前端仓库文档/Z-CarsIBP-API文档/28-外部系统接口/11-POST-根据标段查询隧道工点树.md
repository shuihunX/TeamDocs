# 根据标段查询隧道工点树

**接口地址**：`/znjz/ibp-service/api/zndx/sectionTunnelSiteTree`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按隧道起始里程排序，排除洞门和明洞；正洞工点按起始里程排序后置前

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | true | integer(int64) | integer(int64) |
| statusFlag | 工点开工状态数组：0未开工、1建设中、2已完工；不传或传空数组查询全部 | body | false | array | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListSectionTunnelSiteTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | SectionTunnelSiteTreeVO |
| └─ projectId | 项目ID | integer(int64) | integer(int64) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ tunnelId | 隧道ID | integer(int64) | integer(int64) |
| └─ tunnelName | 隧道名称 | string | string |
| └─ startMileage | 隧道起始里程 | string | string |
| └─ children | 隧道下的工点列表 | array | SectionTunnelSiteTreeSiteVO |
| │ └─ siteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ startMileage | 工点起始里程 | string | string |
| │ └─ statusFlag | 工点开工状态：0未开工、1建设中、2已完工 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "projectId": 0, // 项目ID
      "sectionId": 0, // 标段ID
      "tunnelId": 0, // 隧道ID
      "tunnelName": "", // 隧道名称
      "startMileage": "", // 隧道起始里程
      "children": [ // 隧道下的工点列表
        {
          "siteId": 0, // 工点ID
          "siteName": "", // 工点名称
          "startMileage": "", // 工点起始里程
          "statusFlag": 0 // 工点开工状态：0未开工、1建设中、2已完工
        }
      ]
    }
  ]
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
