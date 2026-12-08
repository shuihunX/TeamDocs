# 查询每个桥梁进度（周、月、年、总）

**接口地址**：`/znjz/ibp-service/api/bridges/getEveryBridgeProgress`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：查询每个桥梁进度（周、月、年、总）

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| secids | 标段ID串，多个标段ID以英文逗号分隔 | body | true | string | string |
| monthStart | 月起始日期，格式：yyyy-MM-dd | body | false | string | string |
| monthEnd | 月结束日期，格式：yyyy-MM-dd | body | false | string | string |
| startDate | 周起始日期，格式：yyyy-MM-dd | body | false | string | string |
| endDate | 周结束日期，格式：yyyy-MM-dd | body | false | string | string |
| day | 日期，查询某天时使用，格式：yyyy-MM-dd | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultEveryBridgeProgressVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 每个桥梁进度查询结果 | EveryBridgeProgressVO | EveryBridgeProgressVO |
| └─ code | 响应编码 | integer(int32) | integer(int32) |
| └─ msg | 响应消息 | string | string |
| └─ result | 桥梁进度列表 | array | BridgeProgressVO |
| │ └─ buildId | 构筑物ID | string | string |
| │ └─ buildName | 构筑物名称 | string | string |
| │ └─ sectionId | 标段ID | string | string |
| │ └─ sectionName | 标段名称 | string | string |
| │ └─ ctAllShouldComplete | 承台累计应完成量 | number | number |
| │ └─ ctYearShouldComplete | 承台年度应完成量 | number | number |
| │ └─ ctdayActual | 承台日实际完成量 | number | number |
| │ └─ ctmonthActual | 承台月实际完成量 | number | number |
| │ └─ ctmonthPlan | 承台月计划完成量 | number | number |
| │ └─ cttotalActual | 承台累计实际完成量 | number | number |
| │ └─ cttotalPlan | 承台累计计划完成量 | number | number |
| │ └─ ctweekActual | 承台周实际完成量 | number | number |
| │ └─ ctweekPlan | 承台周计划完成量 | number | number |
| │ └─ ctyearActual | 承台年实际完成量 | number | number |
| │ └─ ctyearPlan | 承台年计划完成量 | number | number |
| │ └─ dsAllShouldComplete | 墩身累计应完成量 | number | number |
| │ └─ dsYearShouldComplete | 墩身年度应完成量 | number | number |
| │ └─ dsdayActual | 墩身日实际完成量 | number | number |
| │ └─ dsmonthActual | 墩身月实际完成量 | number | number |
| │ └─ dsmonthPlan | 墩身月计划完成量 | number | number |
| │ └─ dstotalActual | 墩身累计实际完成量 | number | number |
| │ └─ dstotalPlan | 墩身累计计划完成量 | number | number |
| │ └─ dsweekActual | 墩身周实际完成量 | number | number |
| │ └─ dsweekPlan | 墩身周计划完成量 | number | number |
| │ └─ dsyearActual | 墩身年实际完成量 | number | number |
| │ └─ dsyearPlan | 墩身年计划完成量 | number | number |
| │ └─ zkzAllShouldComplete | 钻孔桩累计应完成量 | number | number |
| │ └─ zkzYearShouldComplete | 钻孔桩年度应完成量 | number | number |
| │ └─ zkzdayActual | 钻孔桩日实际完成量 | number | number |
| │ └─ zkzmonthActual | 钻孔桩月实际完成量 | number | number |
| │ └─ zkzmonthPlan | 钻孔桩月计划完成量 | number | number |
| │ └─ zkztotalActual | 钻孔桩累计实际完成量 | number | number |
| │ └─ zkztotalPlan | 钻孔桩累计计划完成量 | number | number |
| │ └─ zkzweekActual | 钻孔桩周实际完成量 | number | number |
| │ └─ zkzweekPlan | 钻孔桩周计划完成量 | number | number |
| │ └─ zkzyearActual | 钻孔桩年实际完成量 | number | number |
| │ └─ zkzyearPlan | 钻孔桩年计划完成量 | number | number |
| │ └─ jzlxjDayWcl | 简支梁箱梁架设日完成量 | number | number |
| │ └─ jzlxjMonthWcl | 简支梁箱梁架设月完成量 | number | number |
| │ └─ jzlxjSjl | 简支梁箱梁架设设计量 | number | number |
| │ └─ jzlxjWcl | 简支梁箱梁架设累计完成量 | number | number |
| │ └─ jzlxjWeekWcl | 简支梁箱梁架设周完成量 | number | number |
| │ └─ jzlxjYearWcl | 简支梁箱梁架设年完成量 | number | number |
| │ └─ jzlyzDayWcl | 简支梁预制日完成量 | number | number |
| │ └─ jzlyzDayZlWcl | 简支梁预制日制梁完成量 | number | number |
| │ └─ jzlyzMonthWcl | 简支梁预制月完成量 | number | number |
| │ └─ jzlyzMonthZlWcl | 简支梁预制月制梁完成量 | number | number |
| │ └─ jzlyzSjl | 简支梁预制设计量 | number | number |
| │ └─ jzlyzWcl | 简支梁预制累计完成量 | number | number |
| │ └─ jzlyzWeekWcl | 简支梁预制周完成量 | number | number |
| │ └─ jzlyzWeekZlWcl | 简支梁预制周制梁完成量 | number | number |
| │ └─ jzlyzYearWcl | 简支梁预制年完成量 | number | number |
| │ └─ jzlyzYearZlWcl | 简支梁预制年制梁完成量 | number | number |
| │ └─ jzlyzZlSjl | 简支梁预制制梁设计量 | number | number |
| │ └─ jzlyzZlWcl | 简支梁预制制梁累计完成量 | number | number |
| │ └─ lxlxgDayWcl | 连续梁现浇日完成量 | number | number |
| │ └─ lxlxgHDayWcl | 连续梁现浇合拢日完成量 | number | number |
| │ └─ lxlxgHMonthWcl | 连续梁现浇合拢月完成量 | number | number |
| │ └─ lxlxgHSjl | 连续梁现浇合拢设计量 | number | number |
| │ └─ lxlxgHWcl | 连续梁现浇合拢累计完成量 | number | number |
| │ └─ lxlxgHWeekWcl | 连续梁现浇合拢周完成量 | number | number |
| │ └─ lxlxgHYearWcl | 连续梁现浇合拢年完成量 | number | number |
| │ └─ lxlxgMonthWcl | 连续梁现浇月完成量 | number | number |
| │ └─ lxlxgSjl | 连续梁现浇设计量 | number | number |
| │ └─ lxlxgWcl | 连续梁现浇累计完成量 | number | number |
| │ └─ lxlxgWeekWcl | 连续梁现浇周完成量 | number | number |
| │ └─ lxlxgYearWcl | 连续梁现浇年完成量 | number | number |
| │ └─ lxlxglDayWcl | 连续梁现浇梁日完成量 | number | number |
| │ └─ lxlxglMonthWcl | 连续梁现浇梁月完成量 | number | number |
| │ └─ lxlxglSjl | 连续梁现浇梁设计量 | number | number |
| │ └─ lxlxglWcl | 连续梁现浇梁累计完成量 | number | number |
| │ └─ lxlxglWeekWcl | 连续梁现浇梁周完成量 | number | number |
| │ └─ lxlxglYearWcl | 连续梁现浇梁年完成量 | number | number |
| │ └─ lxlxjDayWcl | 连续梁现浇结构日完成量 | number | number |
| │ └─ lxlxjMonthWcl | 连续梁现浇结构月完成量 | number | number |
| │ └─ lxlxjSjl | 连续梁现浇结构设计量 | number | number |
| │ └─ lxlxjWcl | 连续梁现浇结构累计完成量 | number | number |
| │ └─ lxlxjWeekWcl | 连续梁现浇结构周完成量 | number | number |
| │ └─ lxlxjYearWcl | 连续梁现浇结构年完成量 | number | number |
| │ └─ tsjgctdayActual | 特殊结构承台日实际完成量 | number | number |
| │ └─ tsjgctmonthActual | 特殊结构承台月实际完成量 | number | number |
| │ └─ tsjgcttotalActual | 特殊结构承台累计实际完成量 | number | number |
| │ └─ tsjgctweekActual | 特殊结构承台周实际完成量 | number | number |
| │ └─ tsjgctyearActual | 特殊结构承台年实际完成量 | number | number |
| │ └─ tsjgdsdayActual | 特殊结构墩身日实际完成量 | number | number |
| │ └─ tsjgdsmonthActual | 特殊结构墩身月实际完成量 | number | number |
| │ └─ tsjgdstotalActual | 特殊结构墩身累计实际完成量 | number | number |
| │ └─ tsjgdsweekActual | 特殊结构墩身周实际完成量 | number | number |
| │ └─ tsjgdsyearActual | 特殊结构墩身年实际完成量 | number | number |
| │ └─ tsjgzkzdayActual | 特殊结构钻孔桩日实际完成量 | number | number |
| │ └─ tsjgzkzmonthActual | 特殊结构钻孔桩月实际完成量 | number | number |
| │ └─ tsjgzkztotalActual | 特殊结构钻孔桩累计实际完成量 | number | number |
| │ └─ tsjgzkzweekActual | 特殊结构钻孔桩周实际完成量 | number | number |
| │ └─ tsjgzkzyearActual | 特殊结构钻孔桩年实际完成量 | number | number |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 每个桥梁进度查询结果
    "code": 0, // 响应编码
    "msg": "", // 响应消息
    "result": [ // 桥梁进度列表
      {
        "buildId": "", // 构筑物ID
        "buildName": "", // 构筑物名称
        "sectionId": "", // 标段ID
        "sectionName": "", // 标段名称
        "ctAllShouldComplete": 0, // 承台累计应完成量
        "ctYearShouldComplete": 0, // 承台年度应完成量
        "ctdayActual": 0, // 承台日实际完成量
        "ctmonthActual": 0, // 承台月实际完成量
        "ctmonthPlan": 0, // 承台月计划完成量
        "cttotalActual": 0, // 承台累计实际完成量
        "cttotalPlan": 0, // 承台累计计划完成量
        "ctweekActual": 0, // 承台周实际完成量
        "ctweekPlan": 0, // 承台周计划完成量
        "ctyearActual": 0, // 承台年实际完成量
        "ctyearPlan": 0, // 承台年计划完成量
        "dsAllShouldComplete": 0, // 墩身累计应完成量
        "dsYearShouldComplete": 0, // 墩身年度应完成量
        "dsdayActual": 0, // 墩身日实际完成量
        "dsmonthActual": 0, // 墩身月实际完成量
        "dsmonthPlan": 0, // 墩身月计划完成量
        "dstotalActual": 0, // 墩身累计实际完成量
        "dstotalPlan": 0, // 墩身累计计划完成量
        "dsweekActual": 0, // 墩身周实际完成量
        "dsweekPlan": 0, // 墩身周计划完成量
        "dsyearActual": 0, // 墩身年实际完成量
        "dsyearPlan": 0, // 墩身年计划完成量
        "zkzAllShouldComplete": 0, // 钻孔桩累计应完成量
        "zkzYearShouldComplete": 0, // 钻孔桩年度应完成量
        "zkzdayActual": 0, // 钻孔桩日实际完成量
        "zkzmonthActual": 0, // 钻孔桩月实际完成量
        "zkzmonthPlan": 0, // 钻孔桩月计划完成量
        "zkztotalActual": 0, // 钻孔桩累计实际完成量
        "zkztotalPlan": 0, // 钻孔桩累计计划完成量
        "zkzweekActual": 0, // 钻孔桩周实际完成量
        "zkzweekPlan": 0, // 钻孔桩周计划完成量
        "zkzyearActual": 0, // 钻孔桩年实际完成量
        "zkzyearPlan": 0, // 钻孔桩年计划完成量
        "jzlxjDayWcl": 0, // 简支梁箱梁架设日完成量
        "jzlxjMonthWcl": 0, // 简支梁箱梁架设月完成量
        "jzlxjSjl": 0, // 简支梁箱梁架设设计量
        "jzlxjWcl": 0, // 简支梁箱梁架设累计完成量
        "jzlxjWeekWcl": 0, // 简支梁箱梁架设周完成量
        "jzlxjYearWcl": 0, // 简支梁箱梁架设年完成量
        "jzlyzDayWcl": 0, // 简支梁预制日完成量
        "jzlyzDayZlWcl": 0, // 简支梁预制日制梁完成量
        "jzlyzMonthWcl": 0, // 简支梁预制月完成量
        "jzlyzMonthZlWcl": 0, // 简支梁预制月制梁完成量
        "jzlyzSjl": 0, // 简支梁预制设计量
        "jzlyzWcl": 0, // 简支梁预制累计完成量
        "jzlyzWeekWcl": 0, // 简支梁预制周完成量
        "jzlyzWeekZlWcl": 0, // 简支梁预制周制梁完成量
        "jzlyzYearWcl": 0, // 简支梁预制年完成量
        "jzlyzYearZlWcl": 0, // 简支梁预制年制梁完成量
        "jzlyzZlSjl": 0, // 简支梁预制制梁设计量
        "jzlyzZlWcl": 0, // 简支梁预制制梁累计完成量
        "lxlxgDayWcl": 0, // 连续梁现浇日完成量
        "lxlxgHDayWcl": 0, // 连续梁现浇合拢日完成量
        "lxlxgHMonthWcl": 0, // 连续梁现浇合拢月完成量
        "lxlxgHSjl": 0, // 连续梁现浇合拢设计量
        "lxlxgHWcl": 0, // 连续梁现浇合拢累计完成量
        "lxlxgHWeekWcl": 0, // 连续梁现浇合拢周完成量
        "lxlxgHYearWcl": 0, // 连续梁现浇合拢年完成量
        "lxlxgMonthWcl": 0, // 连续梁现浇月完成量
        "lxlxgSjl": 0, // 连续梁现浇设计量
        "lxlxgWcl": 0, // 连续梁现浇累计完成量
        "lxlxgWeekWcl": 0, // 连续梁现浇周完成量
        "lxlxgYearWcl": 0, // 连续梁现浇年完成量
        "lxlxglDayWcl": 0, // 连续梁现浇梁日完成量
        "lxlxglMonthWcl": 0, // 连续梁现浇梁月完成量
        "lxlxglSjl": 0, // 连续梁现浇梁设计量
        "lxlxglWcl": 0, // 连续梁现浇梁累计完成量
        "lxlxglWeekWcl": 0, // 连续梁现浇梁周完成量
        "lxlxglYearWcl": 0, // 连续梁现浇梁年完成量
        "lxlxjDayWcl": 0, // 连续梁现浇结构日完成量
        "lxlxjMonthWcl": 0, // 连续梁现浇结构月完成量
        "lxlxjSjl": 0, // 连续梁现浇结构设计量
        "lxlxjWcl": 0, // 连续梁现浇结构累计完成量
        "lxlxjWeekWcl": 0, // 连续梁现浇结构周完成量
        "lxlxjYearWcl": 0, // 连续梁现浇结构年完成量
        "tsjgctdayActual": 0, // 特殊结构承台日实际完成量
        "tsjgctmonthActual": 0, // 特殊结构承台月实际完成量
        "tsjgcttotalActual": 0, // 特殊结构承台累计实际完成量
        "tsjgctweekActual": 0, // 特殊结构承台周实际完成量
        "tsjgctyearActual": 0, // 特殊结构承台年实际完成量
        "tsjgdsdayActual": 0, // 特殊结构墩身日实际完成量
        "tsjgdsmonthActual": 0, // 特殊结构墩身月实际完成量
        "tsjgdstotalActual": 0, // 特殊结构墩身累计实际完成量
        "tsjgdsweekActual": 0, // 特殊结构墩身周实际完成量
        "tsjgdsyearActual": 0, // 特殊结构墩身年实际完成量
        "tsjgzkzdayActual": 0, // 特殊结构钻孔桩日实际完成量
        "tsjgzkzmonthActual": 0, // 特殊结构钻孔桩月实际完成量
        "tsjgzkztotalActual": 0, // 特殊结构钻孔桩累计实际完成量
        "tsjgzkzweekActual": 0, // 特殊结构钻孔桩周实际完成量
        "tsjgzkzyearActual": 0 // 特殊结构钻孔桩年实际完成量
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-桥梁形象化>)
