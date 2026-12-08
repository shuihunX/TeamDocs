# 获取详情table表格数据

**接口地址**：`/znjz/ibp-service/api/project-safe-quilty/section-statistics-with-total`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取详情table表格数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | integer(int64) | integer(int64) |
| date |  | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListProSectionStatisticsDetailVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | ProSectionStatisticsDetailVo |
| └─ serialNumber | 序号 | integer(int32) | integer(int32) |
| └─ sectionId | 标段 ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ totalGridCount | 总网络 | integer(int32) | integer(int32) |
| └─ networkOperator | 网络员 | integer(int32) | integer(int32) |
| └─ safetyPerson | 安监专务 | integer(int32) | integer(int32) |
| └─ gridSupervisorSupervisionSum | 网格安全监督员情况 | integer(int32) | integer(int32) |
| └─ constructionTeamSum | 施工作业班组 | integer(int32) | integer(int32) |
| └─ classBeforeCompleteTaskSum | 班前讲话 | integer(int32) | integer(int32) |
| └─ keyProcessCompleteTaskSum | 关键施工作业安全条件确认 | integer(int32) | integer(int32) |
| └─ attendantCompleteTaskSum | 关键施工跟班 | integer(int32) | integer(int32) |
| └─ machineryCheckCompleteTaskSum | 大型作业机械 | integer(int32) | integer(int32) |
| └─ classAfterCompleteTaskSum | 班后总结 | integer(int32) | integer(int32) |
| └─ inspectionsNumber | 检查次数 | integer(int32) | integer(int32) |
| └─ gridSupervisionRate | 网格监督覆盖率 | number(double) | number(double) |
| └─ hazardCount | 安全隐患数 | integer(int32) | integer(int32) |
| └─ rectificationRate | 整改率 | number(double) | number(double) |
| └─ seriousCount | 重大隐患 | integer(int32) | integer(int32) |
| └─ seriousRectificationRate | 重大隐患整改率 | number(double) | number(double) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "serialNumber": 0, // 序号
      "sectionId": 0, // 标段 ID
      "sectionName": "", // 标段名称
      "totalGridCount": 0, // 总网络
      "networkOperator": 0, // 网络员
      "safetyPerson": 0, // 安监专务
      "gridSupervisorSupervisionSum": 0, // 网格安全监督员情况
      "constructionTeamSum": 0, // 施工作业班组
      "classBeforeCompleteTaskSum": 0, // 班前讲话
      "keyProcessCompleteTaskSum": 0, // 关键施工作业安全条件确认
      "attendantCompleteTaskSum": 0, // 关键施工跟班
      "machineryCheckCompleteTaskSum": 0, // 大型作业机械
      "classAfterCompleteTaskSum": 0, // 班后总结
      "inspectionsNumber": 0, // 检查次数
      "gridSupervisionRate": 0, // 网格监督覆盖率
      "hazardCount": 0, // 安全隐患数
      "rectificationRate": 0, // 整改率
      "seriousCount": 0, // 重大隐患
      "seriousRectificationRate": 0 // 重大隐患整改率
    }
  ]
}
```

[返回目录](<../目录.md#tag-项目汇总-安质管理>)
