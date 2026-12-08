# 分页查询有毒有害气体数据

**接口地址**：`/znjz/ibp-service/api/machine/gas/page`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询有毒有害气体数据，支持时间区间查询

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| startTime | 开始时间 | body | false | string(date-time) | string(date-time) |
| endTime | 结束时间 | body | false | string(date-time) | string(date-time) |
| projectId | 项目ID | body | false | string | string |
| sectionId | 标段ID | body | false | string | string |
| siteId | 工点ID | body | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultMachineGasDetectionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultMachineGasDetectionVO | PageResultMachineGasDetectionVO |
| └─ records | 数据列表 | array | MachineGasDetectionVO |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ siteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ gasList | 气体数据 | array | MachineGasDetectionDetailVO |
| │ │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ │ └─ gasDetectionId | 气体检测主表ID | integer(int64) | integer(int64) |
| │ │ └─ sensorId | 传感器唯一识别码 | string | string |
| │ │ └─ sensorType | 传感器类型 1:粉尘(PM10);2:甲烷(CH4);3:一氧化碳(CO);4:二氧化碳(CO2);5:一氧化氮(NO);6:二氧化氮(NO2);7:二氧化硫(SO2);8:氧气(O2);9:硫化氢(H2S);10:湿度(HUMIDITY);11:温度;12:氨气(NH3);13:氯气(CL2);14:PM25;15:风速;16:风压;17:风向;18:TSP;19:气压;20:噪声 | integer(int32) | integer(int32) |
| │ │ └─ realData | 气体实时值 | string | string |
| │ │ └─ unit | 单位 | string | string |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "createTime": "", // 创建时间
        "updateTime": "", // 修改时间
        "id": 0, // 主键ID
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID
        "siteId": 0, // 工点ID
        "gasList": [ // 气体数据
          {
            "createTime": "", // 创建时间
            "updateTime": "", // 修改时间
            "id": 0, // 主键ID
            "gasDetectionId": 0, // 气体检测主表ID
            "sensorId": "", // 传感器唯一识别码
            "sensorType": 0, // 传感器类型 1:粉尘(PM10);2:甲烷(CH4);3:一氧化碳(CO);4:二氧化碳(CO2);5:一氧化氮(NO);6:二氧化氮(NO2);7:二氧化硫(SO2);8:氧气(O2);9:硫化氢(H2S);10:湿度(HUMIDITY);11:温度;12:氨气(NH3);13:氯气(CL2);14:PM25;15:风速;16:风压;17:风向;18:TSP;19:气压;20:噪声
            "realData": "", // 气体实时值
            "unit": "" // 单位
          }
        ]
      }
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-人员机械定位数据上传接口>)
