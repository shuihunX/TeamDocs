# 根据工点id获取工点设计围岩列表

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/listJson`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：根据工点id获取工点设计围岩列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| eqGdID | 工点id | query | true | string | string |
| pageNumber | 当前页 | query | false | integer(int32) | integer(int32) |
| pageSize | 每页条数 | query | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultTunnelPageVOTunnelSurroundingRockVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | TunnelPageVOTunnelSurroundingRockVO | TunnelPageVOTunnelSurroundingRockVO |
| └─ pageNumber |  | integer(int32) | integer(int32) |
| └─ pageSize |  | integer(int32) | integer(int32) |
| └─ total |  | integer(int32) | integer(int32) |
| └─ totalPage |  | integer(int32) | integer(int32) |
| └─ totalSize |  | integer(int32) | integer(int32) |
| └─ content |  | array | TunnelSurroundingRockVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ createDate | 创建日期 | string(date-time) | string(date-time) |
| │ └─ digType | 开挖方式 | integer(int32) | integer(int32) |
| │ └─ digTypeStr | 开挖方式 | string | string |
| │ └─ endMilestone | 结束里程 分米 | integer(int64) | integer(int64) |
| │ └─ endMilestoneWithDK | 结束里程冠号形式 | string | string |
| │ └─ endMilestoneWithFloat | 结束里程 米 | string | string |
| │ └─ endPrefix | 结束冠号 | string | string |
| │ └─ gdID | 工点id | string | string |
| │ └─ gdname | 工点名称 | string | string |
| │ └─ harmfulGeology | 不良地质 | string | string |
| │ └─ harmfulGeologyIds | 不良地质类型id串 | string | string |
| │ └─ jdzb | 实施性进度指标 米/月 | integer(int32) | integer(int32) |
| │ └─ jhwcDateStr | 计划完成日期 | string | string |
| │ └─ mechanizationGrade | 机械配套 | integer(int32) | integer(int32) |
| │ └─ mechanizationGradeStr | 机械配套 | string | string |
| │ └─ modifyDate | 修改日期 | string(date-time) | string(date-time) |
| │ └─ name | 围岩名称 | string | string |
| │ └─ startMileStoneWithDK | 起点里程冠号形式 | string | string |
| │ └─ startMilestone | 起点里程 分米 | integer(int64) | integer(int64) |
| │ └─ startMilestoneWithFloat | 起点里程 米 | string | string |
| │ └─ startPrefix | 起点冠号 | string | string |
| │ └─ useFlag | 逻辑删除 1在用，0删除 | integer(int32) | integer(int32) |
| │ └─ wideningValue | 加宽值 | integer(int32) | integer(int32) |
| │ └─ wyEndDate | 结束日期 | string(date-time) | string(date-time) |
| │ └─ wyEndDateStr | 结束日期 | string | string |
| │ └─ wyStartDate | 起始日期 | string(date-time) | string(date-time) |
| │ └─ wyStartDateStr | 起始日期 | string | string |
| │ └─ wyTime | 实施性该围岩所需时长 天 | integer(int32) | integer(int32) |
| │ └─ wylength | 围岩长度 分米 | integer(int64) | integer(int64) |
| │ └─ wylengthWithFloat | 围岩长度 米 | string | string |
| │ └─ wylevel | 围岩等级 | integer(int32) | integer(int32) |
| │ └─ wylevelStr | 围岩等级 | string | string |
| │ └─ zdxjdzb | 指导性进度指标 米/月 | integer(int32) | integer(int32) |
| │ └─ zdxwyEndDate | 指导性围岩结束日期 | string(date-time) | string(date-time) |
| │ └─ zdxwyEndDateStr | 指导性围岩结束日期 | string | string |
| │ └─ zdxwyStartDate | 指导性围岩开始日期 | string(date-time) | string(date-time) |
| │ └─ zdxwyStartDateStr | 指导性围岩开始日期 | string | string |
| │ └─ zdxwyTime | 指导性该围岩所需时长 天 | integer(int32) | integer(int32) |
| └─ rows |  | array | TunnelSurroundingRockVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ createDate | 创建日期 | string(date-time) | string(date-time) |
| │ └─ digType | 开挖方式 | integer(int32) | integer(int32) |
| │ └─ digTypeStr | 开挖方式 | string | string |
| │ └─ endMilestone | 结束里程 分米 | integer(int64) | integer(int64) |
| │ └─ endMilestoneWithDK | 结束里程冠号形式 | string | string |
| │ └─ endMilestoneWithFloat | 结束里程 米 | string | string |
| │ └─ endPrefix | 结束冠号 | string | string |
| │ └─ gdID | 工点id | string | string |
| │ └─ gdname | 工点名称 | string | string |
| │ └─ harmfulGeology | 不良地质 | string | string |
| │ └─ harmfulGeologyIds | 不良地质类型id串 | string | string |
| │ └─ jdzb | 实施性进度指标 米/月 | integer(int32) | integer(int32) |
| │ └─ jhwcDateStr | 计划完成日期 | string | string |
| │ └─ mechanizationGrade | 机械配套 | integer(int32) | integer(int32) |
| │ └─ mechanizationGradeStr | 机械配套 | string | string |
| │ └─ modifyDate | 修改日期 | string(date-time) | string(date-time) |
| │ └─ name | 围岩名称 | string | string |
| │ └─ startMileStoneWithDK | 起点里程冠号形式 | string | string |
| │ └─ startMilestone | 起点里程 分米 | integer(int64) | integer(int64) |
| │ └─ startMilestoneWithFloat | 起点里程 米 | string | string |
| │ └─ startPrefix | 起点冠号 | string | string |
| │ └─ useFlag | 逻辑删除 1在用，0删除 | integer(int32) | integer(int32) |
| │ └─ wideningValue | 加宽值 | integer(int32) | integer(int32) |
| │ └─ wyEndDate | 结束日期 | string(date-time) | string(date-time) |
| │ └─ wyEndDateStr | 结束日期 | string | string |
| │ └─ wyStartDate | 起始日期 | string(date-time) | string(date-time) |
| │ └─ wyStartDateStr | 起始日期 | string | string |
| │ └─ wyTime | 实施性该围岩所需时长 天 | integer(int32) | integer(int32) |
| │ └─ wylength | 围岩长度 分米 | integer(int64) | integer(int64) |
| │ └─ wylengthWithFloat | 围岩长度 米 | string | string |
| │ └─ wylevel | 围岩等级 | integer(int32) | integer(int32) |
| │ └─ wylevelStr | 围岩等级 | string | string |
| │ └─ zdxjdzb | 指导性进度指标 米/月 | integer(int32) | integer(int32) |
| │ └─ zdxwyEndDate | 指导性围岩结束日期 | string(date-time) | string(date-time) |
| │ └─ zdxwyEndDateStr | 指导性围岩结束日期 | string | string |
| │ └─ zdxwyStartDate | 指导性围岩开始日期 | string(date-time) | string(date-time) |
| │ └─ zdxwyStartDateStr | 指导性围岩开始日期 | string | string |
| │ └─ zdxwyTime | 指导性该围岩所需时长 天 | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": {
    "pageNumber": 0,
    "pageSize": 0,
    "total": 0,
    "totalPage": 0,
    "totalSize": 0,
    "content": [
      {
        "id": 0, // 主键ID
        "createDate": "", // 创建日期
        "digType": 0, // 开挖方式
        "digTypeStr": "", // 开挖方式
        "endMilestone": 0, // 结束里程 分米
        "endMilestoneWithDK": "", // 结束里程冠号形式
        "endMilestoneWithFloat": "", // 结束里程 米
        "endPrefix": "", // 结束冠号
        "gdID": "", // 工点id
        "gdname": "", // 工点名称
        "harmfulGeology": "", // 不良地质
        "harmfulGeologyIds": "", // 不良地质类型id串
        "jdzb": 0, // 实施性进度指标 米/月
        "jhwcDateStr": "", // 计划完成日期
        "mechanizationGrade": 0, // 机械配套
        "mechanizationGradeStr": "", // 机械配套
        "modifyDate": "", // 修改日期
        "name": "", // 围岩名称
        "startMileStoneWithDK": "", // 起点里程冠号形式
        "startMilestone": 0, // 起点里程 分米
        "startMilestoneWithFloat": "", // 起点里程 米
        "startPrefix": "", // 起点冠号
        "useFlag": 0, // 逻辑删除 1在用，0删除
        "wideningValue": 0, // 加宽值
        "wyEndDate": "", // 结束日期
        "wyEndDateStr": "", // 结束日期
        "wyStartDate": "", // 起始日期
        "wyStartDateStr": "", // 起始日期
        "wyTime": 0, // 实施性该围岩所需时长 天
        "wylength": 0, // 围岩长度 分米
        "wylengthWithFloat": "", // 围岩长度 米
        "wylevel": 0, // 围岩等级
        "wylevelStr": "", // 围岩等级
        "zdxjdzb": 0, // 指导性进度指标 米/月
        "zdxwyEndDate": "", // 指导性围岩结束日期
        "zdxwyEndDateStr": "", // 指导性围岩结束日期
        "zdxwyStartDate": "", // 指导性围岩开始日期
        "zdxwyStartDateStr": "", // 指导性围岩开始日期
        "zdxwyTime": 0 // 指导性该围岩所需时长 天
      }
    ],
    "rows": [
      {
        "id": 0, // 主键ID
        "createDate": "", // 创建日期
        "digType": 0, // 开挖方式
        "digTypeStr": "", // 开挖方式
        "endMilestone": 0, // 结束里程 分米
        "endMilestoneWithDK": "", // 结束里程冠号形式
        "endMilestoneWithFloat": "", // 结束里程 米
        "endPrefix": "", // 结束冠号
        "gdID": "", // 工点id
        "gdname": "", // 工点名称
        "harmfulGeology": "", // 不良地质
        "harmfulGeologyIds": "", // 不良地质类型id串
        "jdzb": 0, // 实施性进度指标 米/月
        "jhwcDateStr": "", // 计划完成日期
        "mechanizationGrade": 0, // 机械配套
        "mechanizationGradeStr": "", // 机械配套
        "modifyDate": "", // 修改日期
        "name": "", // 围岩名称
        "startMileStoneWithDK": "", // 起点里程冠号形式
        "startMilestone": 0, // 起点里程 分米
        "startMilestoneWithFloat": "", // 起点里程 米
        "startPrefix": "", // 起点冠号
        "useFlag": 0, // 逻辑删除 1在用，0删除
        "wideningValue": 0, // 加宽值
        "wyEndDate": "", // 结束日期
        "wyEndDateStr": "", // 结束日期
        "wyStartDate": "", // 起始日期
        "wyStartDateStr": "", // 起始日期
        "wyTime": 0, // 实施性该围岩所需时长 天
        "wylength": 0, // 围岩长度 分米
        "wylengthWithFloat": "", // 围岩长度 米
        "wylevel": 0, // 围岩等级
        "wylevelStr": "", // 围岩等级
        "zdxjdzb": 0, // 指导性进度指标 米/月
        "zdxwyEndDate": "", // 指导性围岩结束日期
        "zdxwyEndDateStr": "", // 指导性围岩结束日期
        "zdxwyStartDate": "", // 指导性围岩开始日期
        "zdxwyStartDateStr": "", // 指导性围岩开始日期
        "zdxwyTime": 0 // 指导性该围岩所需时长 天
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
