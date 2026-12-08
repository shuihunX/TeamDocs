# 掌子面稳定性工点级分页查询

**接口地址**：`/znjz/ibp-service/api/zndx/getStabilityWorkingFaceByBuild`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：按标段、隧道、创建时间及是否一致查询工点级评价数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId | 项目ID；不传时按标段、隧道或工点查询 | body | false | string | string |
| siteId | 工点ID；不传时按项目、标段或隧道查询 | body | false | string | string |
| sectionId | 标段ID；不传时根据工点ID查询 | body | false | string | string |
| tunnelId | 隧道ID；不传时根据工点ID查询 | body | false | string | string |
| startCreateTime | 创建开始日期，格式：yyyy-MM-dd | body | false | string | string |
| endCreateTime | 创建结束日期，格式：yyyy-MM-dd | body | false | string | string |
| isConsistent | 现场评价与设计评价是否一致；不传查询全部 | body | false | boolean | boolean |
| isReConsistent | 再次评价与设计评价是否一致；不传查询全部 | body | false | boolean | boolean |
| dgnStabilityType | 初步核实结论：0-稳定(LS)，1-暂时稳定(TS)，2-不稳定(US) | body | false | integer(int32) | integer(int32) |
| comprehensiveStabilityType | 现场核实结论：0-稳定(LS)，1-暂时稳定(TS)，2-不稳定(US) | body | false | integer(int32) | integer(int32) |
| pageNum | 当前页码 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultStabilityWorkingFaceBuildPageVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 掌子面稳定性构筑物级分页返回结果 | StabilityWorkingFaceBuildPageVO | StabilityWorkingFaceBuildPageVO |
| └─ records | 数据列表 | array | StabilityWorkingFaceBuildVO |
| │ └─ serialNumber | 序号 | integer(int64) | integer(int64) |
| │ └─ id | 评价记录ID | string | string |
| │ └─ siteId | 工点ID | string | string |
| │ └─ siteName | 工点名称 | string | string |
| │ └─ mileage | 掌子面里程 | string | string |
| │ └─ rockLevel | 围岩等级 | string | string |
| │ └─ dgnStabilityType | 设计稳定性评价编码 | integer(int32) | integer(int32) |
| │ └─ dgnStabilityTypeName | 设计稳定性评价 | string | string |
| │ └─ stabilityType | 现场稳定性评价编码 | integer(int32) | integer(int32) |
| │ └─ stabilityTypeName | 现场稳定性评价 | string | string |
| │ └─ isConsistent | 现场评价与设计评价是否一致 | boolean | boolean |
| │ └─ isReConsistent | 再次评价与设计评价是否一致 | boolean | boolean |
| │ └─ reStabilityType | 再次评价编码 | integer(int32) | integer(int32) |
| │ └─ reStabilityTypeName | 再次评价 | string | string |
| │ └─ comprehensiveStabilityTypeName | 现场核实结论(考虑超前预加固) | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |
| └─ shouldDo | 掌子面地质素描应做数量 | integer(int64) | integer(int64) |
| └─ done | 掌子面地质素描已做数量 | integer(int64) | integer(int64) |
| └─ count | 现场核实数量 | integer(int64) | integer(int64) |
| └─ consistentCount | 现场核实一致数量 | integer(int64) | integer(int64) |
| └─ inconsistentCount | 现场核实不一致数量 | integer(int64) | integer(int64) |
| └─ reassessCount | 再次评价数量 | integer(int64) | integer(int64) |
| └─ reassessConsistentCount | 再次评价一致数量 | integer(int64) | integer(int64) |
| └─ reassessInconsistentCount | 再次评价不一致数量 | integer(int64) | integer(int64) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 掌子面稳定性构筑物级分页返回结果
    "records": [ // 数据列表
      {
        "serialNumber": 0, // 序号
        "id": "", // 评价记录ID
        "siteId": "", // 工点ID
        "siteName": "", // 工点名称
        "mileage": "", // 掌子面里程
        "rockLevel": "", // 围岩等级
        "dgnStabilityType": 0, // 设计稳定性评价编码
        "dgnStabilityTypeName": "", // 设计稳定性评价
        "stabilityType": 0, // 现场稳定性评价编码
        "stabilityTypeName": "", // 现场稳定性评价
        "isConsistent": false, // 现场评价与设计评价是否一致
        "isReConsistent": false, // 再次评价与设计评价是否一致
        "reStabilityType": 0, // 再次评价编码
        "reStabilityTypeName": "", // 再次评价
        "comprehensiveStabilityTypeName": "" // 现场核实结论(考虑超前预加固)
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false, // 是否有下一页
    "shouldDo": 0, // 掌子面地质素描应做数量
    "done": 0, // 掌子面地质素描已做数量
    "count": 0, // 现场核实数量
    "consistentCount": 0, // 现场核实一致数量
    "inconsistentCount": 0, // 现场核实不一致数量
    "reassessCount": 0, // 再次评价数量
    "reassessConsistentCount": 0, // 再次评价一致数量
    "reassessInconsistentCount": 0 // 再次评价不一致数量
  }
}
```

[返回目录](<../目录.md#tag-外部系统接口>)
