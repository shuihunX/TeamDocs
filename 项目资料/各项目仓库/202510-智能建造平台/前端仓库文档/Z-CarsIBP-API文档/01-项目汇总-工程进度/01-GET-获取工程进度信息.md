# 获取工程进度信息

**接口地址**：`/znjz/ibp-service/api/project-tun-progress/statistics`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取工程进度,包括桥梁,隧道等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| projectId |  | query | true | string | string |
| type |  | query | true | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultProjectProgressVo |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 工程进度 VO | ProjectProgressVo | ProjectProgressVo |
| └─ projectId | 项目 ID | string | string |
| └─ projectName | 项目名称 | string | string |
| └─ projectStartDate | 项目开工时间 | string(date-time) | string(date-time) |
| └─ projectEndDate | 项目竣工时间 | string(date-time) | string(date-time) |
| └─ tunnelVOList | 隧道进度列表 | array | TunnelProgressVO |
| │ └─ tunnelsLength | 隧道长度 | integer(int32) | integer(int32) |
| │ └─ mainLineTunnelsLength | 正线隧道长度 | integer(int32) | integer(int32) |
| │ └─ auxiliaryTunnelsLength | 辅助坑道长度 | integer(int32) | integer(int32) |
| │ └─ constructingTunnels | 在施数量 | integer(int32) | integer(int32) |
| │ └─ notStartedTunnels | 未开工数 | integer(int32) | integer(int32) |
| │ └─ throughTunnels | 已贯通数 | integer(int32) | integer(int32) |
| │ └─ excavationCompleted | 开挖完成量 (km) | number | number |
| │ └─ excavationDesign | 开挖设计量 (km) | number | number |
| │ └─ supportCompleted | 支护完成量 (km) | number | number |
| │ └─ supportDesign | 支护设计量 (km) | number | number |
| │ └─ invertCompleted | 仰拱完成量 (km) | number | number |
| │ └─ invertDesign | 仰拱设计量 (km) | number | number |
| │ └─ liningCompleted | 衬砌完成量 (km) | number | number |
| │ └─ liningDesign | 衬砌设计量 (km) | number | number |
| └─ bridgeVoList | 桥梁进度列表 | array | BridgeProgressVo |
| │ └─ totalBridges | 桥梁总数（座） | integer(int32) | integer(int32) |
| │ └─ mainlineBridges | 正线桥梁（座） | integer(int32) | integer(int32) |
| │ └─ connectingLineBridges | 联络线桥梁（座） | integer(int32) | integer(int32) |
| │ └─ underConstruction | 在施数量（座） | integer(int32) | integer(int32) |
| │ └─ notStarted | 未开工数（座） | integer(int32) | integer(int32) |
| │ └─ completed | 已贯通数（座） | integer(int32) | integer(int32) |
| │ └─ pileCompleted | 桩基完成数量（根） | integer(int32) | integer(int32) |
| │ └─ pileTotal | 桩基总数量（根） | integer(int32) | integer(int32) |
| │ └─ capCompleted | 承台完成数量（个） | integer(int32) | integer(int32) |
| │ └─ capTotal | 承台总数量（个） | integer(int32) | integer(int32) |
| │ └─ pierCompleted | 墩身完成数量（个） | integer(int32) | integer(int32) |
| │ └─ pierTotal | 墩身总数量（个） | integer(int32) | integer(int32) |
| │ └─ beamCompleted | 制梁完成数量（榀） | integer(int32) | integer(int32) |
| │ └─ beamTotal | 制梁总数量（榀） | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 工程进度 VO
    "projectId": "", // 项目 ID
    "projectName": "", // 项目名称
    "projectStartDate": "", // 项目开工时间
    "projectEndDate": "", // 项目竣工时间
    "tunnelVOList": [ // 隧道进度列表
      {
        "tunnelsLength": 0, // 隧道长度
        "mainLineTunnelsLength": 0, // 正线隧道长度
        "auxiliaryTunnelsLength": 0, // 辅助坑道长度
        "constructingTunnels": 0, // 在施数量
        "notStartedTunnels": 0, // 未开工数
        "throughTunnels": 0, // 已贯通数
        "excavationCompleted": 0, // 开挖完成量 (km)
        "excavationDesign": 0, // 开挖设计量 (km)
        "supportCompleted": 0, // 支护完成量 (km)
        "supportDesign": 0, // 支护设计量 (km)
        "invertCompleted": 0, // 仰拱完成量 (km)
        "invertDesign": 0, // 仰拱设计量 (km)
        "liningCompleted": 0, // 衬砌完成量 (km)
        "liningDesign": 0 // 衬砌设计量 (km)
      }
    ],
    "bridgeVoList": [ // 桥梁进度列表
      {
        "totalBridges": 0, // 桥梁总数（座）
        "mainlineBridges": 0, // 正线桥梁（座）
        "connectingLineBridges": 0, // 联络线桥梁（座）
        "underConstruction": 0, // 在施数量（座）
        "notStarted": 0, // 未开工数（座）
        "completed": 0, // 已贯通数（座）
        "pileCompleted": 0, // 桩基完成数量（根）
        "pileTotal": 0, // 桩基总数量（根）
        "capCompleted": 0, // 承台完成数量（个）
        "capTotal": 0, // 承台总数量（个）
        "pierCompleted": 0, // 墩身完成数量（个）
        "pierTotal": 0, // 墩身总数量（个）
        "beamCompleted": 0, // 制梁完成数量（榀）
        "beamTotal": 0 // 制梁总数量（榀）
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-项目汇总-工程进度>)
