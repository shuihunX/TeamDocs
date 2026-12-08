# 获取工点施工信息

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/getCareSitesTy`

**请求方式**：`POST`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取工点施工信息

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| rgdidsStr | 工点id串，以逗号相连 | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTunnelConstructionVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TunnelConstructionVO |
| └─ id | 主键ID | string | string |
| └─ buildId | 隧道id | string | string |
| └─ buildName | 隧道名称 | string | string |
| └─ cardControlDays | 卡控天数 | integer(int32) | integer(int32) |
| └─ conflict | 推演时间与实施性计划完成时间是否冲突 | string | string |
| └─ constructiontypeid | 工点类型ID | integer(int32) | integer(int32) |
| └─ excavationDirection | 开挖方向（0：小里程到大里程，1：大里程到小里程） | integer(int32) | integer(int32) |
| └─ finishLengthWithFloat | 完成长度 | string | string |
| └─ footageDiff | 进尺偏差 | string | string |
| └─ gdType | 工点类型 | integer(int32) | integer(int32) |
| └─ gtTqzhDate | 贯通工期偏差 | integer(int32) | integer(int32) |
| └─ jhwcDate | 计划完成日期 | string(date-time) | string(date-time) |
| └─ name | 工点名称 | string | string |
| └─ planFootageWithFloat | 计划进尺 | string | string |
| └─ planMilestoneWithDK | 计划掘进里程 | string | string |
| └─ projectinfoid | 项目id | string | string |
| └─ projectsectionid | 标段id | string | string |
| └─ sjkgDate | 实际开工日期 | string(date-time) | string(date-time) |
| └─ sjwcDate | 实际完工日期 | string(date-time) | string(date-time) |
| └─ startmile | 起始里程 | string | string |
| └─ stopmile | 结束里程 | string | string |
| └─ tqzhDate | 提前滞后天数 | integer(int32) | integer(int32) |
| └─ tywcDate | 推演完成日期 | string(date-time) | string(date-time) |
| └─ zdxConflict | 推演时间与指导性计划完成时间是否冲突 | string | string |
| └─ zdxGtTqzhDate | 指导性贯通工期偏差 | integer(int32) | integer(int32) |
| └─ zdxJhwcDate | 指导性计划完成日期 | string(date-time) | string(date-time) |
| └─ zdxTqzhDate | 指导性提前（滞后）时间 | integer(int32) | integer(int32) |
| └─ zdxfootageDiff | 指导性进尺偏差 | string | string |
| └─ zdxplanFootageWithFloat | 指导性计划进尺 | string | string |
| └─ zdxplanMilestoneWithDK | 指导性计划进尺 | string | string |
| └─ zdxtywcDate | 指导性推演完成日期 | string(date-time) | string(date-time) |
| └─ zzmEndWithDK | 掌子面结束里程 | string | string |
| └─ zzmStartWithDK | 掌子面起始里程 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": "", // 主键ID
      "buildId": "", // 隧道id
      "buildName": "", // 隧道名称
      "cardControlDays": 0, // 卡控天数
      "conflict": "", // 推演时间与实施性计划完成时间是否冲突
      "constructiontypeid": 0, // 工点类型ID
      "excavationDirection": 0, // 开挖方向（0：小里程到大里程，1：大里程到小里程）
      "finishLengthWithFloat": "", // 完成长度
      "footageDiff": "", // 进尺偏差
      "gdType": 0, // 工点类型
      "gtTqzhDate": 0, // 贯通工期偏差
      "jhwcDate": "", // 计划完成日期
      "name": "", // 工点名称
      "planFootageWithFloat": "", // 计划进尺
      "planMilestoneWithDK": "", // 计划掘进里程
      "projectinfoid": "", // 项目id
      "projectsectionid": "", // 标段id
      "sjkgDate": "", // 实际开工日期
      "sjwcDate": "", // 实际完工日期
      "startmile": "", // 起始里程
      "stopmile": "", // 结束里程
      "tqzhDate": 0, // 提前滞后天数
      "tywcDate": "", // 推演完成日期
      "zdxConflict": "", // 推演时间与指导性计划完成时间是否冲突
      "zdxGtTqzhDate": 0, // 指导性贯通工期偏差
      "zdxJhwcDate": "", // 指导性计划完成日期
      "zdxTqzhDate": 0, // 指导性提前（滞后）时间
      "zdxfootageDiff": "", // 指导性进尺偏差
      "zdxplanFootageWithFloat": "", // 指导性计划进尺
      "zdxplanMilestoneWithDK": "", // 指导性计划进尺
      "zdxtywcDate": "", // 指导性推演完成日期
      "zzmEndWithDK": "", // 掌子面结束里程
      "zzmStartWithDK": "" // 掌子面起始里程
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
