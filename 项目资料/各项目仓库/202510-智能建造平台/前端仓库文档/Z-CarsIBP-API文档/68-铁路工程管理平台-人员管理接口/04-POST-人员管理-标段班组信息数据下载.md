# 人员管理-标段班组信息数据下载

**接口地址**：`/znjz/ibp-service/api/PerMage/getTeamListByBdId`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：人员管理-标段班组信息数据下载

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| bdId | 标段Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTeamInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TeamInfoVO |
| └─ teamId | 班组Id | integer(int64) | integer(int64) |
| └─ teamName | 班组名称 | string | string |
| └─ projectId | 项目Id | integer(int64) | integer(int64) |
| └─ segmentId | 标段Id | integer(int64) | integer(int64) |
| └─ segmentName | 标段名称 | string | string |
| └─ gqId | 工区Id | integer(int64) | integer(int64) |
| └─ gqName | 工区名称 | string | string |
| └─ companyId | 公司Id | string | string |
| └─ companyName | 公司名称 | string | string |
| └─ status | 状态 | integer(int32) | integer(int32) |
| └─ sdate | 开始日期 | string | string |
| └─ edate | 结束日期 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "teamId": 0, // 班组Id
      "teamName": "", // 班组名称
      "projectId": 0, // 项目Id
      "segmentId": 0, // 标段Id
      "segmentName": "", // 标段名称
      "gqId": 0, // 工区Id
      "gqName": "", // 工区名称
      "companyId": "", // 公司Id
      "companyName": "", // 公司名称
      "status": 0, // 状态
      "sdate": "", // 开始日期
      "edate": "" // 结束日期
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员管理接口>)
