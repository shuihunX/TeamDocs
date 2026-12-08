# 获取有权限得工点信息列表

**接口地址**：`/znjz/ibp-service/api/site/list`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取有权限得工点信息列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| majorType |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListDownloadSiteVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | DownloadSiteVO |
| └─ siteId | 工点ID | integer(int64) | integer(int64) |
| └─ siteName | 工点名称 | string | string |
| └─ projectId | 项目Id | integer(int64) | integer(int64) |
| └─ projectName | 项目名称 | string | string |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ areaId | 工区ID | integer(int64) | integer(int64) |
| └─ areaName | 工区名称 | string | string |
| └─ buildId | 构造物ID | integer(int64) | integer(int64) |
| └─ buildName | 构造物名称 | string | string |
| └─ startMileage | 开始里程 | string | string |
| └─ stopMileage | 结束里程 | string | string |
| └─ centerMile | 中心距离 | string | string |
| └─ length | 长度 | string | string |
| └─ siteType | 工点类型 | string | string |
| └─ siteCode | 工点编码 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "siteId": 0, // 工点ID
      "siteName": "", // 工点名称
      "projectId": 0, // 项目Id
      "projectName": "", // 项目名称
      "sectionId": 0, // 标段ID
      "sectionName": "", // 标段名称
      "areaId": 0, // 工区ID
      "areaName": "", // 工区名称
      "buildId": 0, // 构造物ID
      "buildName": "", // 构造物名称
      "startMileage": "", // 开始里程
      "stopMileage": "", // 结束里程
      "centerMile": "", // 中心距离
      "length": "", // 长度
      "siteType": "", // 工点类型
      "siteCode": "" // 工点编码
    }
  ]
}
```

[返回目录](<../目录.md#tag-工点管理>)
