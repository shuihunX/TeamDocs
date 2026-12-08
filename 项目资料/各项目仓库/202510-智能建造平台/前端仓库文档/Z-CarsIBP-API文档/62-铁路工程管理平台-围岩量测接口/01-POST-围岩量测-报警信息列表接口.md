# 围岩量测-报警信息列表接口

**接口地址**：`/znjz/ibp-service/api/bp/rock-mass/warnList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：围岩量测-报警信息列表接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 项目ID或标段ID或工区ID或工点ID（多个ID间用"#"分割） | body | true | string | string |
| type | 节点类型：1-项目、2-标段、3-工区、4-工点 | body | true | integer(int32) | integer(int32) |
| starttime | 节点开始时间 | body | false | string | string |
| endtime | 节点结束时间 | body | false | string | string |
| warnLevel | 报警级别：0-全部、1-黄色报警、2-红色报警 | body | false | integer(int32) | integer(int32) |
| testStatus | 测点状态：0-全部、1-在测、2-停测 | body | false | integer(int32) | integer(int32) |
| removeFlag | 是否关闭：0-未关闭、1-已关闭 | body | false | integer(int32) | integer(int32) |
| dealFlag | 是否处置：0-未处置、1-已处置 | body | false | integer(int32) | integer(int32) |
| pageNo |  | body | false | integer(int32) | integer(int32) |
| pageSize |  | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageRockMassWornVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页围岩量测-报警信息列表接口 | PageRockMassWornVO | PageRockMassWornVO |
| └─ records |  | array | RockMassWarnVO |
| │ └─ id | 报警信息ID | integer(int64) | integer(int64) |
| │ └─ pqId | 片区ID | string | string |
| │ └─ gcbId | 工程管理处ID | string | string |
| │ └─ projectInfoId | 项目ID | string | string |
| │ └─ projectInfoName | 项目名称 | string | string |
| │ └─ projectSectionId | 标段ID | string | string |
| │ └─ projectSectionName | 标段名称 | string | string |
| │ └─ projectAreaId | 工区ID | string | string |
| │ └─ projectAreaName | 工区名称 | string | string |
| │ └─ projectSiteId | 工点ID | string | string |
| │ └─ projectSiteName | 工点名称 | string | string |
| │ └─ sectId | 断面ID | string | string |
| │ └─ sectName | 断面名称 | string | string |
| │ └─ monitorobjectId | 测点ID | string | string |
| │ └─ monitorobjectName | 测点名称 | string | string |
| │ └─ style | 测点类型：GD-拱顶下沉，SL-周边收敛，DB-地表下沉 | string | string |
| │ └─ warnLevel | 报警级别：1-黄色报警，2-红色报警 | integer(int32) | integer(int32) |
| │ └─ peak | 累计变形量(mm) | number(double) | number(double) |
| │ └─ speed | 变形速率(mm/d) | number(double) | number(double) |
| │ └─ warnTime | 报警时间 | string(date-time) | string(date-time) |
| │ └─ warndealTime | 关闭时间 | string(date-time) | string(date-time) |
| │ └─ removeFlag | 是否关闭：0-未关闭，1-已关闭 | integer(int32) | integer(int32) |
| │ └─ dealFlag | 是否处置：0-未处置，1-已处置 | integer(int32) | integer(int32) |
| │ └─ remarks | 备注 | string | string |
| │ └─ useregistId | 上传app账户ID | integer(int64) | integer(int64) |
| │ └─ account | 上传账户 | string | string |
| │ └─ messagesendFlag | 是否已经发送短信：0-未发送，1-已发送，2-发送失败 | integer(int32) | integer(int32) |
| │ └─ creatDate | 上传时间 | string(date-time) | string(date-time) |
| │ └─ wreckFlag | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ rockLevel | 围岩级别 | string | string |
| │ └─ monFlag | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ handleDesc | 处理措施 | string | string |
| │ └─ interval | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ liableUser | 处置人员 | string | string |
| │ └─ measureValue | 暂未使用字段 | number(double) | number(double) |
| │ └─ warnDeal | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ warnFlag | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ handleDescOthers | 处置措施其他信息 | string | string |
| │ └─ handleInfos | 处置详情 | string | string |
| └─ total |  | integer(int32) | integer(int32) |
| └─ size |  | integer(int32) | integer(int32) |
| └─ current |  | integer(int32) | integer(int32) |
| └─ pages |  | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页围岩量测-报警信息列表接口
    "records": [
      {
        "id": 0, // 报警信息ID
        "pqId": "", // 片区ID
        "gcbId": "", // 工程管理处ID
        "projectInfoId": "", // 项目ID
        "projectInfoName": "", // 项目名称
        "projectSectionId": "", // 标段ID
        "projectSectionName": "", // 标段名称
        "projectAreaId": "", // 工区ID
        "projectAreaName": "", // 工区名称
        "projectSiteId": "", // 工点ID
        "projectSiteName": "", // 工点名称
        "sectId": "", // 断面ID
        "sectName": "", // 断面名称
        "monitorobjectId": "", // 测点ID
        "monitorobjectName": "", // 测点名称
        "style": "", // 测点类型：GD-拱顶下沉，SL-周边收敛，DB-地表下沉
        "warnLevel": 0, // 报警级别：1-黄色报警，2-红色报警
        "peak": 0, // 累计变形量(mm)
        "speed": 0, // 变形速率(mm/d)
        "warnTime": "", // 报警时间
        "warndealTime": "", // 关闭时间
        "removeFlag": 0, // 是否关闭：0-未关闭，1-已关闭
        "dealFlag": 0, // 是否处置：0-未处置，1-已处置
        "remarks": "", // 备注
        "useregistId": 0, // 上传app账户ID
        "account": "", // 上传账户
        "messagesendFlag": 0, // 是否已经发送短信：0-未发送，1-已发送，2-发送失败
        "creatDate": "", // 上传时间
        "wreckFlag": 0, // 暂未使用字段
        "rockLevel": "", // 围岩级别
        "monFlag": 0, // 暂未使用字段
        "handleDesc": "", // 处理措施
        "interval": 0, // 暂未使用字段
        "liableUser": "", // 处置人员
        "measureValue": 0, // 暂未使用字段
        "warnDeal": 0, // 暂未使用字段
        "warnFlag": 0, // 暂未使用字段
        "handleDescOthers": "", // 处置措施其他信息
        "handleInfos": "" // 处置详情
      }
    ],
    "total": 0,
    "size": 0,
    "current": 0,
    "pages": 0
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-围岩量测接口>)
