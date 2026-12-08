# 智能施组-根据项目ID查询计划的重点工程

**接口地址**：`/znjz/ibp-service/api/outPortData/getZdgcInfo`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：智能施组-根据项目ID查询计划的重点工程

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目Id | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultZdgcStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 重难点工程VO | ZdgcStatsVO | ZdgcStatsVO |
| └─ keyLineNum |  | integer(int32) | integer(int32) |
| └─ totalNum |  | integer(int32) | integer(int32) |
| └─ normalNum |  | string | string |
| └─ aheadNum |  | string | string |
| └─ list |  | array | ZdgcInfoVO |
| │ └─ id | 主键 ID | string | string |
| │ └─ projectId | 项目 ID | string | string |
| │ └─ sectionId | 标段 ID | string | string |
| │ └─ buildId | 构筑物 ID | string | string |
| │ └─ typeCode | 构筑物类型 | string | string |
| │ └─ buildName | 构筑物名称 | string | string |
| │ └─ processName | 工序名称 | string | string |
| │ └─ keyPath | 关键路径序号 | string | string |
| │ └─ quantity | 计划量 | string | string |
| │ └─ sjUnit | 设计量单位 | string | string |
| │ └─ jhPlanEnd | 计划结束时间 | string(date) | string(date) |
| │ └─ tyPlanEnd | 推演完工时间 | string(date) | string(date) |
| │ └─ gqTqZhTs | 工期提前/滞后天数 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 重难点工程VO
    "keyLineNum": 0,
    "totalNum": 0,
    "normalNum": "",
    "aheadNum": "",
    "list": [
      {
        "id": "", // 主键 ID
        "projectId": "", // 项目 ID
        "sectionId": "", // 标段 ID
        "buildId": "", // 构筑物 ID
        "typeCode": "", // 构筑物类型
        "buildName": "", // 构筑物名称
        "processName": "", // 工序名称
        "keyPath": "", // 关键路径序号
        "quantity": "", // 计划量
        "sjUnit": "", // 设计量单位
        "jhPlanEnd": "", // 计划结束时间
        "tyPlanEnd": "", // 推演完工时间
        "gqTqZhTs": "" // 工期提前/滞后天数
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-智能施组接口>)
