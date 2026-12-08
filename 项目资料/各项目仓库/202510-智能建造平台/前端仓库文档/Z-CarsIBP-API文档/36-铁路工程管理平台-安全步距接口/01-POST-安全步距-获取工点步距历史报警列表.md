# 安全步距-获取工点步距历史报警列表

**接口地址**：`/znjz/ibp-service/api/safeStepDistance/findGdStepHisOverrunList`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：安全步距-获取工点步距历史报警列表

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| rgdid | 工点id | body | false | string | string |
| page |  | body | false | integer(int32) | integer(int32) |
| limit |  | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageSafeStepDistanceVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页安全步距-获取工点步距历史报警接口 | PageSafeStepDistanceVO | PageSafeStepDistanceVO |
| └─ rows |  | array | SafeStepDistanceVO |
| │ └─ id | 记录ID | integer(int64) | integer(int64) |
| │ └─ closedState | 关闭状态 | integer(int32) | integer(int32) |
| │ └─ createDate | 创建日期 | string(date-time) | string(date-time) |
| │ └─ currentState | 当前状态（0:正常, 1:异常） | integer(int32) | integer(int32) |
| │ └─ dayreportid | 日报ID | integer(int64) | integer(int64) |
| │ └─ ecAqbj |  | number(double) | number(double) |
| │ └─ ecBjAlarmMiles | 二衬报警米数 | number(double) | number(double) |
| │ └─ ecWyAct | 二衬步距报警围岩类别 | integer(int32) | integer(int32) |
| │ └─ modifyDate | 修改日期 | string(date-time) | string(date-time) |
| │ └─ name | 工点名称 | string | string |
| │ └─ projectid | 项目ID | integer(int64) | integer(int64) |
| │ └─ recordid | 关联记录ID | integer(int64) | integer(int64) |
| │ └─ reportDate | 报告日期 | string(date-time) | string(date-time) |
| │ └─ reportDateStr | 报告日期字符串格式（yyyy-MM-dd） | string | string |
| │ └─ rgdid | 基础平台工点ID | integer(int64) | integer(int64) |
| │ └─ sectionid | 标段ID | integer(int64) | integer(int64) |
| │ └─ type | 节点类型（1:项目, 2:标段, 3:工区, 4:工点） | integer(int32) | integer(int32) |
| │ └─ useflag | 使用标志 (1:有效, 0:无效) | integer(int32) | integer(int32) |
| │ └─ wyAct | 围岩等级 | integer(int32) | integer(int32) |
| │ └─ ygAqbj |  | number(double) | number(double) |
| │ └─ ygBjAlarmMiles |  | number(double) | number(double) |
| │ └─ ygWyAct | 仰拱围岩等级 | integer(int32) | integer(int32) |
| │ └─ zzmecAqbj |  | number(double) | number(double) |
| │ └─ zzmygAqbj |  | number(double) | number(double) |
| └─ count |  | integer(int32) | integer(int32) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页安全步距-获取工点步距历史报警接口
    "rows": [
      {
        "id": 0, // 记录ID
        "closedState": 0, // 关闭状态
        "createDate": "", // 创建日期
        "currentState": 0, // 当前状态（0:正常, 1:异常）
        "dayreportid": 0, // 日报ID
        "ecAqbj": 0,
        "ecBjAlarmMiles": 0, // 二衬报警米数
        "ecWyAct": 0, // 二衬步距报警围岩类别
        "modifyDate": "", // 修改日期
        "name": "", // 工点名称
        "projectid": 0, // 项目ID
        "recordid": 0, // 关联记录ID
        "reportDate": "", // 报告日期
        "reportDateStr": "", // 报告日期字符串格式（yyyy-MM-dd）
        "rgdid": 0, // 基础平台工点ID
        "sectionid": 0, // 标段ID
        "type": 0, // 节点类型（1:项目, 2:标段, 3:工区, 4:工点）
        "useflag": 0, // 使用标志 (1:有效, 0:无效)
        "wyAct": 0, // 围岩等级
        "ygAqbj": 0,
        "ygBjAlarmMiles": 0,
        "ygWyAct": 0, // 仰拱围岩等级
        "zzmecAqbj": 0,
        "zzmygAqbj": 0
      }
    ],
    "count": 0
  }
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-安全步距接口>)
