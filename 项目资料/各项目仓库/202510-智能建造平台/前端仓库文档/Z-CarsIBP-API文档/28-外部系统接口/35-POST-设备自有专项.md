# 设备自有专项

**接口地址**：`/znjz/ibp-service/api/zndx/arrivalStats`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：设备自有专项

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| raw |  | body | false | object | object |
| config |  | body | false | JSONConfig | JSONConfig |
| └─ keyComparator |  |  | false | object | object |
| └─ ignoreError |  |  | false | boolean | boolean |
| └─ ignoreCase |  |  | false | boolean | boolean |
| └─ dateFormat |  |  | false | string | string |
| └─ ignoreNullValue |  |  | false | boolean | boolean |
| └─ transientSupport |  |  | false | boolean | boolean |
| └─ stripTrailingZeros |  |  | false | boolean | boolean |
| └─ checkDuplicate |  |  | false | boolean | boolean |
| └─ writeLongAsString |  |  | false | boolean | boolean |
| └─ order |  |  | false | boolean | boolean |
| empty |  | body | false | boolean | boolean |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultArrivalStatsVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 设备自有专项VO | ArrivalStatsVO | ArrivalStatsVO |
| └─ orgScope | 请求维度：PROJECT \| SECTION | string | string |
| └─ sourceId | 项目 ID | string | string |
| └─ summary | 顶栏五张卡片（计划为 0，已到位由 rows 汇总） | Z1EquipmentArrivalStatsSummaryDto | Z1EquipmentArrivalStatsSummaryDto |
| │ └─ supportingPlanSetCount | 计划配套相关设备（套） | integer(int64) | integer(int64) |
| │ └─ supportingArrivedSetCount | 已到位配套数（套） | integer(int64) | integer(int64) |
| │ └─ rockDrillPlanCount | 三臂凿岩台车计划（台） | integer(int64) | integer(int64) |
| │ └─ rockDrillArrivedCount | 三臂凿岩台车已到位（台） | integer(int64) | integer(int64) |
| │ └─ archFramePlanCount | 拱架安装台车计划（台） | integer(int64) | integer(int64) |
| │ └─ archFrameArrivedCount | 拱架安装台车已到位（台） | integer(int64) | integer(int64) |
| │ └─ wetSprayPlanCount | 混凝土湿喷台车计划（台） | integer(int64) | integer(int64) |
| │ └─ wetSprayArrivedCount | 混凝土湿喷台车已到位（台） | integer(int64) | integer(int64) |
| │ └─ drillAnchorPlanCount | 钻锚注一体机计划（台） | integer(int64) | integer(int64) |
| │ └─ drillAnchorArrivedCount | 钻锚注一体机已到位（台） | integer(int64) | integer(int64) |
| └─ rows | 表格数据（标段或隧道行） | array | Z1EquipmentArrivalStatsRowDto |
| │ └─ orgScope | 本行聚合的组织维度：SECTION（按标段）或 SITE（按工点/隧道） | string | string |
| │ └─ sourceId | 与 orgScope 对应的业务主键 | string | string |
| │ └─ sectionName | 标段名称（PROJECT 按标段汇总、SECTION 按工点拆行时均有值） | string | string |
| │ └─ tunnelName | 隧道 / 工点名称（SECTION 范围、关联 T_Z1_EQUIPMENT_SITE 时有值） | string | string |
| │ └─ faceCount | 掌子面数（个）。暂无数据源，默认 null，由前端按需补数。 | integer(int64) | integer(int64) |
| │ └─ workSiteCount | 已开工掌子面数（已开工工点数量） | integer(int32) | integer(int32) |
| │ └─ mainWorkSiteCount | 掌子面数（个） | integer(int32) | integer(int32) |
| │ └─ buildId | 隧道构筑物 ID | string | string |
| │ └─ tunnelCount | 标段下隧道个数标段下隧道个数 | integer(int64) | integer(int64) |
| │ └─ configuredSetCount | 配置数量（套）/ 计划配套套数。暂无计划数据源，接口固定返回 0。 | integer(int64) | integer(int64) |
| │ └─ arrivedSetCount | 到位数量（套）。由服务层按 totalCount（四类设备台数合计）写入，顶栏「已到位配套数」对其求和。 | integer(int64) | integer(int64) |
| │ └─ rockDrillJumboCount | 凿岩台车台数：对外到货统计为 EQUIPMENT_TYPE 含「凿岩」的设备（如一臂/两臂/三臂凿岩台车等）。 | integer(int64) | integer(int64) |
| │ └─ archFrameInstallCarCount | 拱架安装台车：EQUIPMENT_TYPE 含「拱架」 | integer(int64) | integer(int64) |
| │ └─ concreteWetSprayCount | 混凝土湿喷：对外到货统计为 EQUIPMENT_TYPE 含「湿喷」的设备 | integer(int64) | integer(int64) |
| │ └─ drillAnchorGroutAllInOneCount | 钻锚注一体机：EQUIPMENT_TYPE 含「钻锚」 | integer(int64) | integer(int64) |
| │ └─ totalCount | 上述四类设备条数合计（台） | integer(int64) | integer(int64) |
| └─ totalCount |  | integer(int64) | integer(int64) |
| └─ pageNum |  | integer(int32) | integer(int32) |
| └─ pageSize |  | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 设备自有专项VO
    "orgScope": "", // 请求维度：PROJECT \| SECTION
    "sourceId": "", // 项目 ID
    "summary": { // 顶栏五张卡片（计划为 0，已到位由 rows 汇总）
      "supportingPlanSetCount": 0, // 计划配套相关设备（套）
      "supportingArrivedSetCount": 0, // 已到位配套数（套）
      "rockDrillPlanCount": 0, // 三臂凿岩台车计划（台）
      "rockDrillArrivedCount": 0, // 三臂凿岩台车已到位（台）
      "archFramePlanCount": 0, // 拱架安装台车计划（台）
      "archFrameArrivedCount": 0, // 拱架安装台车已到位（台）
      "wetSprayPlanCount": 0, // 混凝土湿喷台车计划（台）
      "wetSprayArrivedCount": 0, // 混凝土湿喷台车已到位（台）
      "drillAnchorPlanCount": 0, // 钻锚注一体机计划（台）
      "drillAnchorArrivedCount": 0 // 钻锚注一体机已到位（台）
    },
    "rows": [ // 表格数据（标段或隧道行）
      {
        "orgScope": "", // 本行聚合的组织维度：SECTION（按标段）或 SITE（按工点/隧道）
        "sourceId": "", // 与 orgScope 对应的业务主键
        "sectionName": "", // 标段名称（PROJECT 按标段汇总、SECTION 按工点拆行时均有值）
        "tunnelName": "", // 隧道 / 工点名称（SECTION 范围、关联 T_Z1_EQUIPMENT_SITE 时有值）
        "faceCount": 0, // 掌子面数（个）。暂无数据源，默认 null，由前端按需补数。
        "workSiteCount": 0, // 已开工掌子面数（已开工工点数量）
        "mainWorkSiteCount": 0, // 掌子面数（个）
        "buildId": "", // 隧道构筑物 ID
        "tunnelCount": 0, // 标段下隧道个数标段下隧道个数
        "configuredSetCount": 0, // 配置数量（套）/ 计划配套套数。暂无计划数据源，接口固定返回 0。
        "arrivedSetCount": 0, // 到位数量（套）。由服务层按 totalCount（四类设备台数合计）写入，顶栏「已到位配套数」对其求和。
        "rockDrillJumboCount": 0, // 凿岩台车台数：对外到货统计为 EQUIPMENT_TYPE 含「凿岩」的设备（如一臂/两臂/三臂凿岩台车等）。
        "archFrameInstallCarCount": 0, // 拱架安装台车：EQUIPMENT_TYPE 含「拱架」
        "concreteWetSprayCount": 0, // 混凝土湿喷：对外到货统计为 EQUIPMENT_TYPE 含「湿喷」的设备
        "drillAnchorGroutAllInOneCount": 0, // 钻锚注一体机：EQUIPMENT_TYPE 含「钻锚」
        "totalCount": 0 // 上述四类设备条数合计（台）
      }
    ],
    "totalCount": 0,
    "pageNum": 0,
    "pageSize": 0
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
