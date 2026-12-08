# 获取施工计划统计列表

**接口地址**：`/znjz/ibp-service/api/secure/penetration/construction/plan/list`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：根据路局 ID、类型和日期查询施工计划统计

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 路局ID | body | false | string | string |
| type | 2 项目 3 标段 | body | false | string | string |
| date | 日期 | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListConstructionPlanVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ConstructionPlanVO |
| └─ id | 标段 ID | string | string |
| └─ name | 标段名称 | string | string |
| └─ constructionPlanStatsDetailVo | 施工计划统计详情 | ConstructionPlanStatsDetailVo | ConstructionPlanStatsDetailVo |
| │ └─ gridSupervisorSupervisionSum | 网格安全监督员情况 | integer(int32) | integer(int32) |
| │ └─ constructionTeamSum | 施工作业班组 | integer(int32) | integer(int32) |
| │ └─ classBeforeCompleteTaskSum | 班前讲话 | integer(int32) | integer(int32) |
| │ └─ keyProcessCompleteTaskSum | 关键施工作业安全条件确认 | integer(int32) | integer(int32) |
| │ └─ attendantCompleteTaskSum | 关键施工跟班 | integer(int32) | integer(int32) |
| │ └─ machineryCheckCompleteTaskSum | 大型作业机械 | integer(int32) | integer(int32) |
| │ └─ classAfterCompleteTaskSum | 班后总结 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 标段 ID
      "name": "", // 标段名称
      "constructionPlanStatsDetailVo": { // 施工计划统计详情
        "gridSupervisorSupervisionSum": 0, // 网格安全监督员情况
        "constructionTeamSum": 0, // 施工作业班组
        "classBeforeCompleteTaskSum": 0, // 班前讲话
        "keyProcessCompleteTaskSum": 0, // 关键施工作业安全条件确认
        "attendantCompleteTaskSum": 0, // 关键施工跟班
        "machineryCheckCompleteTaskSum": 0, // 大型作业机械
        "classAfterCompleteTaskSum": 0 // 班后总结
      }
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全穿透式>)
