# 获取隧道衬砌防脱空任务报告

**接口地址**：`/znjz/ibp-service/api/SMS/task-report`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据标段ID和监测任务ID查询任务报告

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | query | true | string | string |
| taskId | 监测任务ID | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTaskReportVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 隧道衬砌防脱空任务报告数据 | TaskReportVO | TaskReportVO |
| └─ reportNo | 报告编号，对应任务编号 | string | string |
| └─ surroundingRockGrade | 围岩等级 | string | string |
| └─ mileageFrom | 起点里程 | string | string |
| └─ mileageTo | 终点里程 | string | string |
| └─ schemeName | 监测方案名称 | string | string |
| └─ evaluateGrade | 评估等级 | string | string |
| └─ constructionUnitName | 施工单位 | string | string |
| └─ technicianName | 技术员 | string | string |
| └─ supervisorUnitName | 监理单位 | string | string |
| └─ supervisorName | 监理员 | string | string |
| └─ startTime | 监测开始时间 | string | string |
| └─ endTime | 监测结束时间 | string | string |
| └─ designCementConsumption | 设计浇筑方量 | number(double) | number(double) |
| └─ actualCementConsumption | 实际浇筑方量 | number(double) | number(double) |
| └─ pumpingConcretePressure | 混凝土泵送压力 | number(double) | number(double) |
| └─ schemeItems | 监测方案详情列表 | array | TaskReportSchemeItemVO |
| │ └─ code | 测线编号 | string | string |
| │ └─ checkNum | 测点数量 | integer(int32) | integer(int32) |
| │ └─ l | 测线与上一模板距离 | number(double) | number(double) |
| │ └─ r | 测线与下一模板距离 | number(double) | number(double) |
| │ └─ d | 测线中测点距离 | number(double) | number(double) |
| │ └─ c | 测线与拱顶中线距离 | number(double) | number(double) |
| └─ activeMonitorResults | 主动监测结果列表 | array | TaskReportActiveMonitorResultVO |
| │ └─ name | 测线编号 | string | string |
| │ └─ data | 主动监测结果 | string | string |
| └─ remark | 说明 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 隧道衬砌防脱空任务报告数据
    "reportNo": "", // 报告编号，对应任务编号
    "surroundingRockGrade": "", // 围岩等级
    "mileageFrom": "", // 起点里程
    "mileageTo": "", // 终点里程
    "schemeName": "", // 监测方案名称
    "evaluateGrade": "", // 评估等级
    "constructionUnitName": "", // 施工单位
    "technicianName": "", // 技术员
    "supervisorUnitName": "", // 监理单位
    "supervisorName": "", // 监理员
    "startTime": "", // 监测开始时间
    "endTime": "", // 监测结束时间
    "designCementConsumption": 0, // 设计浇筑方量
    "actualCementConsumption": 0, // 实际浇筑方量
    "pumpingConcretePressure": 0, // 混凝土泵送压力
    "schemeItems": [ // 监测方案详情列表
      {
        "code": "", // 测线编号
        "checkNum": 0, // 测点数量
        "l": 0, // 测线与上一模板距离
        "r": 0, // 测线与下一模板距离
        "d": 0, // 测线中测点距离
        "c": 0 // 测线与拱顶中线距离
      }
    ],
    "activeMonitorResults": [ // 主动监测结果列表
      {
        "name": "", // 测线编号
        "data": "" // 主动监测结果
      }
    ],
    "remark": "" // 说明
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道衬砌防脱空>)
