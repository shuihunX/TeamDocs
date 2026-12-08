# 根据条件获取EBS详情

**接口地址**：`/znjz/ibp-service/api/construction/log/getEbsDetailByConditions`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据项目ID和工点ID获取EBS详情数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID | body | true | string | string |
| siteId | 工点ID | body | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListEbsDetailVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | EbsDetailVO |
| └─ id | EBS ID | string | string |
| └─ sectionId | 标段ID | string | string |
| └─ sectionName | 标段名称 | string | string |
| └─ projectId | 项目ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ siteId | 工点ID | string | string |
| └─ siteName | 工点名称 | string | string |
| └─ areaId | 区域ID | string | string |
| └─ areaName | 区域名称 | string | string |
| └─ parentId | 父级ID | string | string |
| └─ startDate | 开始日期 | string | string |
| └─ endDate | 结束日期 | string | string |
| └─ majorId | 专业ID | string | string |
| └─ majorName | 专业名称 | string | string |
| └─ code | 编码 | string | string |
| └─ name | 名称 | string | string |
| └─ finishState | 完成状态 | string | string |
| └─ initaccumulatedamount | 初始累计金额 | string | string |
| └─ accumulatedamount | 累计金额 | string | string |
| └─ isLeaf | 是否叶子节点 | string | string |
| └─ ebsAccumulatedSum | EBS累计金额 | string | string |
| └─ totalSum | 总金额 | string | string |
| └─ quantity | 数量 | string | string |
| └─ tmpid | 临时 ID | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // EBS ID
      "sectionId": "", // 标段ID
      "sectionName": "", // 标段名称
      "projectId": "", // 项目ID
      "projectName": "", // 项目名称
      "siteId": "", // 工点ID
      "siteName": "", // 工点名称
      "areaId": "", // 区域ID
      "areaName": "", // 区域名称
      "parentId": "", // 父级ID
      "startDate": "", // 开始日期
      "endDate": "", // 结束日期
      "majorId": "", // 专业ID
      "majorName": "", // 专业名称
      "code": "", // 编码
      "name": "", // 名称
      "finishState": "", // 完成状态
      "initaccumulatedamount": "", // 初始累计金额
      "accumulatedamount": "", // 累计金额
      "isLeaf": "", // 是否叶子节点
      "ebsAccumulatedSum": "", // EBS累计金额
      "totalSum": "", // 总金额
      "quantity": "", // 数量
      "tmpid": "" // 临时 ID
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-施工日志接口数据>)
