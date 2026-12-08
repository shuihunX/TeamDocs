# 增量获取工点下的日报数据接口

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/getByGdIdAndDate`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：增量获取工点下的日报数据接口

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| rgdid | 工点id | query | true | string | string |
| startDate | 起始日期，格式：yyyy-MM-dd | query | true | string | string |
| endDate | 结束日期，格式：yyyy-MM-dd | query | true | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTunnelDailyReportVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TunnelDailyReportVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ digType | 开挖方式编码 | integer(int32) | integer(int32) |
| └─ digTypeStr | 开挖方式名称 | string | string |
| └─ ecFootage | 二衬进尺（分米） | integer(int32) | integer(int32) |
| └─ ecFootageWithFloat | 二衬进尺（米，带小数） | string | string |
| └─ ecMileStone | 二衬里程（分米） | integer(int32) | integer(int32) |
| └─ ecMileStoneWithDK | 二衬里程（冠号形式，如DK259+528.0） | string | string |
| └─ ecMileStoneWithFloat | 二衬里程（米，带小数） | string | string |
| └─ ecPrefix | 二衬里程冠号（如DK） | string | string |
| └─ gdID | 工点ID | integer(int64) | integer(int64) |
| └─ gdName | 工点名称 | string | string |
| └─ sourceId | 数据源ID | integer(int64) | integer(int64) |
| └─ isMultipleEc | 是否跳二衬（0:否，1:是） | integer(int32) | integer(int32) |
| └─ isMultipleYg | 是否跳仰拱（0:否，1:是） | integer(int32) | integer(int32) |
| └─ modifyTime | 修改时间 | string(date-time) | string(date-time) |
| └─ modifyTimeStr | 修改时间（字符串格式） | string | string |
| └─ recordId | 日志系统记录ID | string | string |
| └─ reportDate | 填报日期 | string(date-time) | string(date-time) |
| └─ reportDateStr | 填报日期（字符串格式） | string | string |
| └─ reportUser | 填报人姓名 | string | string |
| └─ rgdid | 基础平台工点ID | string | string |
| └─ useFlag | 使用标识（1:在用，0:逻辑删除） | integer(int32) | integer(int32) |
| └─ userID | 填报人用户ID | string | string |
| └─ wyAct | 实际围岩等级编码 | integer(int32) | integer(int32) |
| └─ wyActStr | 实际围岩等级显示文本（如"Ⅳ"） | string | string |
| └─ wyDesign | 设计围岩等级编码 | integer(int32) | integer(int32) |
| └─ wyDesignStr | 设计围岩等级显示文本 | string | string |
| └─ ygFootage | 仰拱进尺（分米） | integer(int32) | integer(int32) |
| └─ ygFootageWithFloat | 仰拱进尺（米，带小数） | string | string |
| └─ ygMileStone | 仰拱里程（分米） | integer(int32) | integer(int32) |
| └─ ygMileStoneWithDK | 仰拱里程（冠号形式，如DK259+444.0） | string | string |
| └─ ygMileStoneWithFloat | 仰拱里程（米，带小数） | string | string |
| └─ ygPrefix | 仰拱里程冠号（如DK） | string | string |
| └─ zzmFootage | 掌子面进尺（分米） | integer(int32) | integer(int32) |
| └─ zzmFootageWithFloat | 掌子面进尺（米，带小数） | string | string |
| └─ zzmJhFootage | 掌子面计划进尺（分米） | integer(int32) | integer(int32) |
| └─ zzmJhFootageWithFloat | 掌子面计划进尺（米，带小数） | string | string |
| └─ zzmMileStone | 掌子面里程（分米） | integer(int32) | integer(int32) |
| └─ zzmMileStoneWithDK | 掌子面里程（冠号形式，如DK259+345.0） | string | string |
| └─ zzmMileStoneWithFloat | 掌子面里程（米，带小数） | string | string |
| └─ zzmPrefix | 掌子面里程冠号（如DK） | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 主键ID
      "digType": 0, // 开挖方式编码
      "digTypeStr": "", // 开挖方式名称
      "ecFootage": 0, // 二衬进尺（分米）
      "ecFootageWithFloat": "", // 二衬进尺（米，带小数）
      "ecMileStone": 0, // 二衬里程（分米）
      "ecMileStoneWithDK": "", // 二衬里程（冠号形式，如DK259+528.0）
      "ecMileStoneWithFloat": "", // 二衬里程（米，带小数）
      "ecPrefix": "", // 二衬里程冠号（如DK）
      "gdID": 0, // 工点ID
      "gdName": "", // 工点名称
      "sourceId": 0, // 数据源ID
      "isMultipleEc": 0, // 是否跳二衬（0:否，1:是）
      "isMultipleYg": 0, // 是否跳仰拱（0:否，1:是）
      "modifyTime": "", // 修改时间
      "modifyTimeStr": "", // 修改时间（字符串格式）
      "recordId": "", // 日志系统记录ID
      "reportDate": "", // 填报日期
      "reportDateStr": "", // 填报日期（字符串格式）
      "reportUser": "", // 填报人姓名
      "rgdid": "", // 基础平台工点ID
      "useFlag": 0, // 使用标识（1:在用，0:逻辑删除）
      "userID": "", // 填报人用户ID
      "wyAct": 0, // 实际围岩等级编码
      "wyActStr": "", // 实际围岩等级显示文本（如"Ⅳ"）
      "wyDesign": 0, // 设计围岩等级编码
      "wyDesignStr": "", // 设计围岩等级显示文本
      "ygFootage": 0, // 仰拱进尺（分米）
      "ygFootageWithFloat": "", // 仰拱进尺（米，带小数）
      "ygMileStone": 0, // 仰拱里程（分米）
      "ygMileStoneWithDK": "", // 仰拱里程（冠号形式，如DK259+444.0）
      "ygMileStoneWithFloat": "", // 仰拱里程（米，带小数）
      "ygPrefix": "", // 仰拱里程冠号（如DK）
      "zzmFootage": 0, // 掌子面进尺（分米）
      "zzmFootageWithFloat": "", // 掌子面进尺（米，带小数）
      "zzmJhFootage": 0, // 掌子面计划进尺（分米）
      "zzmJhFootageWithFloat": "", // 掌子面计划进尺（米，带小数）
      "zzmMileStone": 0, // 掌子面里程（分米）
      "zzmMileStoneWithDK": "", // 掌子面里程（冠号形式，如DK259+345.0）
      "zzmMileStoneWithFloat": "", // 掌子面里程（米，带小数）
      "zzmPrefix": "" // 掌子面里程冠号（如DK）
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
