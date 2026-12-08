# 掌子面稳定性标段级别页面

**接口地址**：`/znjz/ibp-service/api/zndx/getStabilityWorkingFaceBySection`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：展示的是隧道数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionId | 标段ID | body | true | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultStabilityWorkingFaceSectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 掌子面稳定性标段级返回结果 | StabilityWorkingFaceSectionVO | StabilityWorkingFaceSectionVO |
| └─ shouldDo | 掌子面地质素描应做数量 | integer(int64) | integer(int64) |
| └─ done | 掌子面地质素描已做数量 | integer(int64) | integer(int64) |
| └─ count | 现场核实数量 | integer(int64) | integer(int64) |
| └─ consistentCount | 初步评价一致数量 | integer(int64) | integer(int64) |
| └─ inconsistentCount | 初步评价不一致数量 | integer(int64) | integer(int64) |
| └─ reassessCount | 再次评价数量 | integer(int64) | integer(int64) |
| └─ reassessConsistentCount | 再次评价一致数量 | integer(int64) | integer(int64) |
| └─ reassessInconsistentCount | 再次评价不一致数量 | integer(int64) | integer(int64) |
| └─ preliminaryLsCount | 初步核实结论稳定数量 | integer(int64) | integer(int64) |
| └─ preliminaryTsCount | 初步核实结论暂时稳定数量 | integer(int64) | integer(int64) |
| └─ preliminaryUsCount | 初步核实结论不稳定数量 | integer(int64) | integer(int64) |
| └─ siteLsCount | 现场核实结论稳定数量 | integer(int64) | integer(int64) |
| └─ siteTsCount | 现场核实结论暂时稳定数量 | integer(int64) | integer(int64) |
| └─ siteUsCount | 现场核实结论不稳定数量 | integer(int64) | integer(int64) |
| └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| └─ sectionName | 标段名称 | string | string |
| └─ rows | 隧道统计列表，首行为合计 | array | StabilityWorkingFaceTunnelRowVO |
| │ └─ shouldDo | 掌子面地质素描应做数量 | integer(int64) | integer(int64) |
| │ └─ done | 掌子面地质素描已做数量 | integer(int64) | integer(int64) |
| │ └─ count | 现场核实数量 | integer(int64) | integer(int64) |
| │ └─ consistentCount | 初步评价一致数量 | integer(int64) | integer(int64) |
| │ └─ inconsistentCount | 初步评价不一致数量 | integer(int64) | integer(int64) |
| │ └─ reassessCount | 再次评价数量 | integer(int64) | integer(int64) |
| │ └─ reassessConsistentCount | 再次评价一致数量 | integer(int64) | integer(int64) |
| │ └─ reassessInconsistentCount | 再次评价不一致数量 | integer(int64) | integer(int64) |
| │ └─ preliminaryLsCount | 初步核实结论稳定数量 | integer(int64) | integer(int64) |
| │ └─ preliminaryTsCount | 初步核实结论暂时稳定数量 | integer(int64) | integer(int64) |
| │ └─ preliminaryUsCount | 初步核实结论不稳定数量 | integer(int64) | integer(int64) |
| │ └─ siteLsCount | 现场核实结论稳定数量 | integer(int64) | integer(int64) |
| │ └─ siteTsCount | 现场核实结论暂时稳定数量 | integer(int64) | integer(int64) |
| │ └─ siteUsCount | 现场核实结论不稳定数量 | integer(int64) | integer(int64) |
| │ └─ serialNumber | 序号，合计行显示“合计” | string | string |
| │ └─ total | 是否为合计行 | boolean | boolean |
| │ └─ tunnelId | 隧道ID | integer(int64) | integer(int64) |
| │ └─ tunnelName | 隧道名称 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 掌子面稳定性标段级返回结果
    "shouldDo": 0, // 掌子面地质素描应做数量
    "done": 0, // 掌子面地质素描已做数量
    "count": 0, // 现场核实数量
    "consistentCount": 0, // 初步评价一致数量
    "inconsistentCount": 0, // 初步评价不一致数量
    "reassessCount": 0, // 再次评价数量
    "reassessConsistentCount": 0, // 再次评价一致数量
    "reassessInconsistentCount": 0, // 再次评价不一致数量
    "preliminaryLsCount": 0, // 初步核实结论稳定数量
    "preliminaryTsCount": 0, // 初步核实结论暂时稳定数量
    "preliminaryUsCount": 0, // 初步核实结论不稳定数量
    "siteLsCount": 0, // 现场核实结论稳定数量
    "siteTsCount": 0, // 现场核实结论暂时稳定数量
    "siteUsCount": 0, // 现场核实结论不稳定数量
    "sectionId": 0, // 标段ID
    "sectionName": "", // 标段名称
    "rows": [ // 隧道统计列表，首行为合计
      {
        "shouldDo": 0, // 掌子面地质素描应做数量
        "done": 0, // 掌子面地质素描已做数量
        "count": 0, // 现场核实数量
        "consistentCount": 0, // 初步评价一致数量
        "inconsistentCount": 0, // 初步评价不一致数量
        "reassessCount": 0, // 再次评价数量
        "reassessConsistentCount": 0, // 再次评价一致数量
        "reassessInconsistentCount": 0, // 再次评价不一致数量
        "preliminaryLsCount": 0, // 初步核实结论稳定数量
        "preliminaryTsCount": 0, // 初步核实结论暂时稳定数量
        "preliminaryUsCount": 0, // 初步核实结论不稳定数量
        "siteLsCount": 0, // 现场核实结论稳定数量
        "siteTsCount": 0, // 现场核实结论暂时稳定数量
        "siteUsCount": 0, // 现场核实结论不稳定数量
        "serialNumber": "", // 序号，合计行显示“合计”
        "total": false, // 是否为合计行
        "tunnelId": 0, // 隧道ID
        "tunnelName": "" // 隧道名称
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
