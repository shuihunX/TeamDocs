# 获取标段安全风险统计信息(查询详情-标段统计)

**接口地址**：`/znjz/ibp-service/api/project-safe-quilty/safe-risk-section`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取标段安全风险统计信息，包括网格数、风险源数量等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| date |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProSafeRiskVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProSafeRiskVo |
| └─ id | 查询数据Id | integer(int64) | integer(int64) |
| └─ name | 查询数据名称 | string | string |
| └─ totalGridCount | 总网格数 | integer(int32) | integer(int32) |
| └─ gridSupervisionRate | 网格监督覆盖率 (百分比) | number | number |
| └─ enabledGridCount | 启用网格数 | integer(int32) | integer(int32) |
| └─ preWorkMeetingCount | 班前喊话次数 | integer(int32) | integer(int32) |
| └─ todayConstructionGridCount | 今日施工网格数 | integer(int32) | integer(int32) |
| └─ inspectionCount | 检查次数 | integer(int32) | integer(int32) |
| └─ majorRiskCount | 重大风险数量 (红色) | integer(int32) | integer(int32) |
| └─ largerRiskCount | 较大风险数量 (橙色) | integer(int32) | integer(int32) |
| └─ generalRiskCount | 一般风险数量 (黄色) | integer(int32) | integer(int32) |
| └─ lowRiskCount | 低风险数量 (蓝色) | integer(int32) | integer(int32) |
| └─ networkOperator | 网络员 | integer(int32) | integer(int32) |
| └─ safetyPerson | 安监专务 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 查询数据Id
      "name": "", // 查询数据名称
      "totalGridCount": 0, // 总网格数
      "gridSupervisionRate": 0, // 网格监督覆盖率 (百分比)
      "enabledGridCount": 0, // 启用网格数
      "preWorkMeetingCount": 0, // 班前喊话次数
      "todayConstructionGridCount": 0, // 今日施工网格数
      "inspectionCount": 0, // 检查次数
      "majorRiskCount": 0, // 重大风险数量 (红色)
      "largerRiskCount": 0, // 较大风险数量 (橙色)
      "generalRiskCount": 0, // 一般风险数量 (黄色)
      "lowRiskCount": 0, // 低风险数量 (蓝色)
      "networkOperator": 0, // 网络员
      "safetyPerson": 0 // 安监专务
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-安质管理>)
