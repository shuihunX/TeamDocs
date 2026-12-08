# 围岩量测-测点信息列表-含报警状态接口

**接口地址**：`/znjz/ibp-service/api/bp/rock-mass/siteListCZ`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：围岩量测-测点信息列表-含报警状态接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id | 项目ID或标段ID或 工区ID或工点ID （多个ID间用“#”分割） | body | false | string | string |
| type | 节点类型（1代表项目、2代表标段、 3代表工区、4代表工点（必填） | body | false | integer(int32) | integer(int32) |
| pageNo | 分页查询：当前页数（不填默认第1页） | body | false | integer(int32) | integer(int32) |
| pageSize | 分页查询：每页显示条数（不填默认10条） | body | false | integer(int32) | integer(int32) |
| sectName | 断面名称（模糊查询） | body | false | string | string |
| siteName | 测点名称（模糊查询） | body | false | string | string |
| useFlag | 测点状态（0/不填：全部 1：在测 2：停测） | body | false | integer(int32) | integer(int32) |
| warnLevel | 报警级别（该参数用于筛选产生报警的测点信息 0/不填：此参数无效，不做筛选条件 1：黄色报警 2：红色报警 3：黄色报警+红色报警） | body | false | integer(int32) | integer(int32) |
| removeFlag | 报警是否关闭（该参数用于筛选产生报警的测点信息 0：未关闭 1：已关闭 2/不填：此参数无效，不做筛选条件） | body | false | integer(int32) | integer(int32) |
| dealFlag | 报警是否处置（该参数用于筛选产生报警的测点信息 0：未处置 1：已处置 2/不填：此参数无效，不做筛选条件） | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageStastionListVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | PageStastionListVO | PageStastionListVO |
| └─ records |  | array | StastionListVO |
| │ └─ id | 测点ID | integer(int64) | integer(int64) |
| │ └─ projectInfoId | 项目ID | integer(int64) | integer(int64) |
| │ └─ projectInfoName | 项目信息名称 | string | string |
| │ └─ projectSectionId | 标段ID | integer(int64) | integer(int64) |
| │ └─ projectSectionName | 标段名称 | string | string |
| │ └─ projectAreaId | 工区ID | integer(int64) | integer(int64) |
| │ └─ projectAreaName | 工区名称 | string | string |
| │ └─ projectSiteId | 工点ID | integer(int64) | integer(int64) |
| │ └─ projectSiteName | 工点名称 | string | string |
| │ └─ code | 测点编码 | string | string |
| │ └─ sectid | 断面ID | integer(int64) | integer(int64) |
| │ └─ rockLevelId | 围岩级别ID | integer(int64) | integer(int64) |
| │ └─ rocklevel | 围岩级别 | string | string |
| │ └─ sectName | 断面名称 | string | string |
| │ └─ name | 测点名称 | string | string |
| │ └─ objKilo | 埋设里程 | string | string |
| │ └─ layTime | 首测时间 | string(date-time) | string(date-time) |
| │ └─ remarks | 备注 | string | string |
| │ └─ style | 测点类型 GD:拱顶下沉 SL：周边收敛 DB：地表下沉 | string | string |
| │ └─ userregistId | app账号id | integer(int64) | integer(int64) |
| │ └─ creatDate | 上传时间 | string(date-time) | string(date-time) |
| │ └─ flag | 测点标志位（1：其他 2：收敛） | integer(int32) | integer(int32) |
| │ └─ qichi | 测量期次 | string | string |
| │ └─ useFlag | 测点状态（0：删除 1：在测 2：停测） | integer(int32) | integer(int32) |
| │ └─ vcount | 暂未使用字段 | integer(int32) | integer(int32) |
| │ └─ warnlevel | 报警级别：1-黄色报警，2-红色报警 | integer(int32) | integer(int32) |
| │ └─ value | 该测点最新量测数据-监测值(m) | number(double) | number(double) |
| │ └─ sinkValue | 该测点最新量测数据-变形值(mm) | number(double) | number(double) |
| │ └─ accuValue | 该测点最新量测数据-累计变形量(mm) | number(double) | number(double) |
| │ └─ interval | 该测点最新量测数据-时间间隔(h) | number(double) | number(double) |
| │ └─ sinkSpeed | 该测点最新量测数据-变形速率(mm/d) | number(double) | number(double) |
| │ └─ faceKilo | 该测点最新量测数据-距掌子面距离(m) | string | string |
| │ └─ warnFlag | 报警状态（该测点是否产生过报警信息 0：没有报警 1：黄色报警 2：红色报警 3：黄色报警+红色报警） | integer(int32) | integer(int32) |
| │ └─ monitorDate | 该测点最新量测数据-监测时间 | string(date-time) | string(date-time) |
| │ └─ lcCreatDate | 该测点最新量测数据-数据上传时间 | string(date-time) | string(date-time) |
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
  "data": {
    "records": [
      {
        "id": 0, // 测点ID
        "projectInfoId": 0, // 项目ID
        "projectInfoName": "", // 项目信息名称
        "projectSectionId": 0, // 标段ID
        "projectSectionName": "", // 标段名称
        "projectAreaId": 0, // 工区ID
        "projectAreaName": "", // 工区名称
        "projectSiteId": 0, // 工点ID
        "projectSiteName": "", // 工点名称
        "code": "", // 测点编码
        "sectid": 0, // 断面ID
        "rockLevelId": 0, // 围岩级别ID
        "rocklevel": "", // 围岩级别
        "sectName": "", // 断面名称
        "name": "", // 测点名称
        "objKilo": "", // 埋设里程
        "layTime": "", // 首测时间
        "remarks": "", // 备注
        "style": "", // 测点类型 GD:拱顶下沉 SL：周边收敛 DB：地表下沉
        "userregistId": 0, // app账号id
        "creatDate": "", // 上传时间
        "flag": 0, // 测点标志位（1：其他 2：收敛）
        "qichi": "", // 测量期次
        "useFlag": 0, // 测点状态（0：删除 1：在测 2：停测）
        "vcount": 0, // 暂未使用字段
        "warnlevel": 0, // 报警级别：1-黄色报警，2-红色报警
        "value": 0, // 该测点最新量测数据-监测值(m)
        "sinkValue": 0, // 该测点最新量测数据-变形值(mm)
        "accuValue": 0, // 该测点最新量测数据-累计变形量(mm)
        "interval": 0, // 该测点最新量测数据-时间间隔(h)
        "sinkSpeed": 0, // 该测点最新量测数据-变形速率(mm/d)
        "faceKilo": "", // 该测点最新量测数据-距掌子面距离(m)
        "warnFlag": 0, // 报警状态（该测点是否产生过报警信息 0：没有报警 1：黄色报警 2：红色报警 3：黄色报警+红色报警）
        "monitorDate": "", // 该测点最新量测数据-监测时间
        "lcCreatDate": "" // 该测点最新量测数据-数据上传时间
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
