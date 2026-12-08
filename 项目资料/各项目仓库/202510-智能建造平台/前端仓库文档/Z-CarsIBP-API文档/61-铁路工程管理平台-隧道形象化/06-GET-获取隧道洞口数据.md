# 获取隧道洞口数据

**接口地址**：`/znjz/ibp-service/api/bp/tunnel/getGdListBySectionIdAndHoleAndGdType`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：获取隧道洞口数据

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| sectionIds | 标段id串，以逗号相连 | query | false | string | string |
| gdTypes | 工点类型，以逗号相连 | query | false | string | string |
| hole | 是否洞口，0否1是 | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultListTunnelPortalInfoVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data |  | array | TunnelPortalInfoVO |
| └─ id | 主键ID | integer(int64) | integer(int64) |
| └─ bjAlert | 步距预警值 | integer(int32) | integer(int32) |
| └─ bjAlertStr | 步距预警 | string | string |
| └─ cardControlDays | 卡控点天数 | integer(int32) | integer(int32) |
| └─ categoryLine | 线路类别（正洞、明洞、洞门：双线0、左线1、右线2、单线3） | integer(int32) | integer(int32) |
| └─ changeBadMiles | 围岩变坏米数 | integer(int32) | integer(int32) |
| └─ changeGoodMiles | 围岩变好米数 | integer(int32) | integer(int32) |
| └─ confirmFlag | 连续里程是否需确认: 0不需要，1需要 | integer(int32) | integer(int32) |
| └─ constructionMethod | 施工方法（0，钻爆法,1，掘进机（TBM）法,2，盾构法,3，明挖法） | integer(int32) | integer(int32) |
| └─ createDate | 创建日期 | string(date-time) | string(date-time) |
| └─ dayeclength | 日二衬开挖进度 | integer(int32) | integer(int32) |
| └─ daykwlength | 日掌子面开挖进度 | integer(int32) | integer(int32) |
| └─ dayyglength | 日仰拱开挖进度 | integer(int32) | integer(int32) |
| └─ deviationLength | 相对正线里程偏移长度（针对于平导类型工点） | integer(int32) | integer(int32) |
| └─ ecEnd | 二衬前端里程 分米 | integer(int64) | integer(int64) |
| └─ ecEndWithDK | 二衬前端里程冠号形式 | string | string |
| └─ ecEndWithFloat | 二衬前端里程 米 | string | string |
| └─ ecPrefix | 二衬冠号 | string | string |
| └─ ecStart | 二衬起始里程 分米 | integer(int64) | integer(int64) |
| └─ ecStartWithDK | 二衬起始冠号形式 | string | string |
| └─ ecStartWithFloat | 二衬起始里程 米 | string | string |
| └─ ecWyAct | 二衬步距报警围岩类别 | integer(int32) | integer(int32) |
| └─ ecbjAlert | 掌子面-二衬 安全步距 米 | integer(int32) | integer(int32) |
| └─ endMilestone | 结束里程 分米 | integer(int64) | integer(int64) |
| └─ endMilestoneWithDK | 结束里程冠号形式 | string | string |
| └─ endMilestoneWithFloat | 结束里程 米 | string | string |
| └─ endPrefix | 结束冠号 | string | string |
| └─ excavationDirection | 开挖方向（0：小里程到大里程，1：大里程到小里程） | integer(int32) | integer(int32) |
| └─ finishLength | 完成长度 分米 | integer(int64) | integer(int64) |
| └─ finishLengthWithFloat | 完成长度 米 | string | string |
| └─ gdLength | 工点长度 | integer(int64) | integer(int64) |
| └─ gdType | 工点类型 | integer(int32) | integer(int32) |
| └─ gdTypeStr | 工点类型 | string | string |
| └─ hengtongdaoType | 横通道类型（正洞-平导 0、正洞-正洞 1、正洞-平导-正洞 2、正洞-排烟通道 3） | integer(int32) | integer(int32) |
| └─ iconCls | 树节点类型 | string | string |
| └─ intersectList | 横通道相交工点列表 | string | string |
| └─ intersectRgdId | 横洞支洞-与X横洞相交工点ID | string | string |
| └─ intersectSite | 横洞支洞-与X横洞相交位置（小里程0、大里程1） | integer(int32) | integer(int32) |
| └─ isOrNotHole | 是否是洞口 0 否, 1 是 | integer(int32) | integer(int32) |
| └─ jdAlert | 进度预警 | integer(int32) | integer(int32) |
| └─ jdAlertStr | 进度预警 | string | string |
| └─ jhkgDate | 计划开工日期 | string(date-time) | string(date-time) |
| └─ jhkgDateStr | 计划开工日期 | string | string |
| └─ jhwcDate | 计划完成日期 | string(date-time) | string(date-time) |
| └─ jhwcDateStr | 计划完成日期 | string | string |
| └─ logSystemStatus | 日志系统中工点状态 0:未开工 1：建设中 2：已完成 3：停工 | integer(int32) | integer(int32) |
| └─ modifyDate | 修改日期 | string(date-time) | string(date-time) |
| └─ modifyDateStr | 修改日期 | string | string |
| └─ monthkwlength | 月开挖进度 | integer(int32) | integer(int32) |
| └─ name | 工点名称 | string | string |
| └─ noChangeMiles | 工点围岩变化米数 | integer(int32) | integer(int32) |
| └─ pdList | 平导列表 | string | string |
| └─ planFootage | 计划开累进尺 分米 | integer(int64) | integer(int64) |
| └─ planMilestone | 计划掘进里程 分米 | integer(int64) | integer(int64) |
| └─ planMilestoneWithDK | 计划掘进 米 | string | string |
| └─ priority | 优先级 | integer(int64) | integer(int64) |
| └─ projectInfoId | 项目id | string | string |
| └─ projectSectionId | 标段id | string | string |
| └─ relativeMilestoneWithDK | 相对于隧道正线的里程冠号形式 | string | string |
| └─ relativeMilestoneWithFloat | 相对于隧道正线的里程 分米 | string | string |
| └─ rgdID | 基础平台工点id | string | string |
| └─ rmodifyDate | 基础平台修改日期 | string(date-time) | string(date-time) |
| └─ side1Type | 侧别（斜井、横洞、支洞：左0、右1） | integer(int32) | integer(int32) |
| └─ side2Type | 侧别（平导、排烟通道、救援平导：左0、中1、右2） | integer(int32) | integer(int32) |
| └─ sjkgDate | 实际开工日期 | string(date-time) | string(date-time) |
| └─ sjkgDateStr | 实际开工日期 | string | string |
| └─ startIntersectLineType | 起点相交线别 | integer(int32) | integer(int32) |
| └─ startMilestone | 起始里程 分米 | integer(int64) | integer(int64) |
| └─ startMilestoneWithDK | 起始里程冠号形式 | string | string |
| └─ startMilestoneWithFloat | 起始里程 米 | string | string |
| └─ startPrefix | 起始冠号 | string | string |
| └─ statusFlag | 施工状态 0未开工 1建设中 2已完工 | integer(int32) | integer(int32) |
| └─ statusFlagStr | 施工状态 | string | string |
| └─ synchronicTime | 同步时间 | string(date-time) | string(date-time) |
| └─ tqzhDate | 提前滞后天数 | integer(int32) | integer(int32) |
| └─ tywcDate | 推演完成日期 | string(date-time) | string(date-time) |
| └─ tywcDateStr | 推演完成日期 | string | string |
| └─ useFlag | 逻辑删除 0删除 1在用 | integer(int32) | integer(int32) |
| └─ weekkwlength | 周开挖长度 | integer(int32) | integer(int32) |
| └─ ygEnd | 仰拱前端里程 分米 | integer(int64) | integer(int64) |
| └─ ygEndWithDK | 仰拱前端里程 冠号形式 | string | string |
| └─ ygEndWithFloat | 仰拱前端里程 米 | string | string |
| └─ ygPrefix | 仰拱冠号 | string | string |
| └─ ygStart | 仰拱起始里程 分米 | integer(int64) | integer(int64) |
| └─ ygStartWithDK | 仰拱起始里程 冠号形式 | string | string |
| └─ ygStartWithFloat | 仰拱起始里程 米 | string | string |
| └─ ygWyAct | 仰拱围岩等级 | integer(int32) | integer(int32) |
| └─ ygbjAlert | 仰拱安全步距 长度 米 | integer(int32) | integer(int32) |
| └─ yxList | 右线工点列表 | string | string |
| └─ zdList | 正洞工点列表 | string | string |
| └─ zdxJhkgDate | 指导性计划开挖时间 | string(date-time) | string(date-time) |
| └─ zdxJhkgDateStr | 指导性计划开挖时间 | string | string |
| └─ zdxJhwcDate | 指导性计划完成时间 | string(date-time) | string(date-time) |
| └─ zdxJhwcDateStr | 指导性计划完成时间 | string | string |
| └─ zdxTqzhDate | 指导性提前滞后天数 | integer(int32) | integer(int32) |
| └─ zdxplanFootage | 指导性计划开累进尺 分米 | integer(int64) | integer(int64) |
| └─ zdxplanMilestone | 指导性计划掘进里程 | integer(int64) | integer(int64) |
| └─ zdxplanMilestoneWithDK | 指导性计划掘进里程冠号形式 | string | string |
| └─ zdxtywcDate | 指导性推演完成日期 | string(date-time) | string(date-time) |
| └─ zxList | 左线工点列表 | string | string |
| └─ zzmEnd | 掌子面前端里程 分米 | integer(int64) | integer(int64) |
| └─ zzmEndWithDK | 掌子面前端里程 冠号形式 | string | string |
| └─ zzmEndWithFloat | 掌子面前端里程 米 | string | string |
| └─ zzmPrefix | 掌子面冠号 | string | string |
| └─ zzmStart | 掌子面起始里程 分米 | integer(int64) | integer(int64) |
| └─ zzmStartWithDK | 掌子面起始里程 冠号形式 | string | string |
| └─ zzmStartWithFloat | 掌子面起始里程 米 | string | string |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": [
    {
      "id": 0, // 主键ID
      "bjAlert": 0, // 步距预警值
      "bjAlertStr": "", // 步距预警
      "cardControlDays": 0, // 卡控点天数
      "categoryLine": 0, // 线路类别（正洞、明洞、洞门：双线0、左线1、右线2、单线3）
      "changeBadMiles": 0, // 围岩变坏米数
      "changeGoodMiles": 0, // 围岩变好米数
      "confirmFlag": 0, // 连续里程是否需确认: 0不需要，1需要
      "constructionMethod": 0, // 施工方法（0，钻爆法,1，掘进机（TBM）法,2，盾构法,3，明挖法）
      "createDate": "", // 创建日期
      "dayeclength": 0, // 日二衬开挖进度
      "daykwlength": 0, // 日掌子面开挖进度
      "dayyglength": 0, // 日仰拱开挖进度
      "deviationLength": 0, // 相对正线里程偏移长度（针对于平导类型工点）
      "ecEnd": 0, // 二衬前端里程 分米
      "ecEndWithDK": "", // 二衬前端里程冠号形式
      "ecEndWithFloat": "", // 二衬前端里程 米
      "ecPrefix": "", // 二衬冠号
      "ecStart": 0, // 二衬起始里程 分米
      "ecStartWithDK": "", // 二衬起始冠号形式
      "ecStartWithFloat": "", // 二衬起始里程 米
      "ecWyAct": 0, // 二衬步距报警围岩类别
      "ecbjAlert": 0, // 掌子面-二衬 安全步距 米
      "endMilestone": 0, // 结束里程 分米
      "endMilestoneWithDK": "", // 结束里程冠号形式
      "endMilestoneWithFloat": "", // 结束里程 米
      "endPrefix": "", // 结束冠号
      "excavationDirection": 0, // 开挖方向（0：小里程到大里程，1：大里程到小里程）
      "finishLength": 0, // 完成长度 分米
      "finishLengthWithFloat": "", // 完成长度 米
      "gdLength": 0, // 工点长度
      "gdType": 0, // 工点类型
      "gdTypeStr": "", // 工点类型
      "hengtongdaoType": 0, // 横通道类型（正洞-平导 0、正洞-正洞 1、正洞-平导-正洞 2、正洞-排烟通道 3）
      "iconCls": "", // 树节点类型
      "intersectList": "", // 横通道相交工点列表
      "intersectRgdId": "", // 横洞支洞-与X横洞相交工点ID
      "intersectSite": 0, // 横洞支洞-与X横洞相交位置（小里程0、大里程1）
      "isOrNotHole": 0, // 是否是洞口 0 否, 1 是
      "jdAlert": 0, // 进度预警
      "jdAlertStr": "", // 进度预警
      "jhkgDate": "", // 计划开工日期
      "jhkgDateStr": "", // 计划开工日期
      "jhwcDate": "", // 计划完成日期
      "jhwcDateStr": "", // 计划完成日期
      "logSystemStatus": 0, // 日志系统中工点状态 0:未开工 1：建设中 2：已完成 3：停工
      "modifyDate": "", // 修改日期
      "modifyDateStr": "", // 修改日期
      "monthkwlength": 0, // 月开挖进度
      "name": "", // 工点名称
      "noChangeMiles": 0, // 工点围岩变化米数
      "pdList": "", // 平导列表
      "planFootage": 0, // 计划开累进尺 分米
      "planMilestone": 0, // 计划掘进里程 分米
      "planMilestoneWithDK": "", // 计划掘进 米
      "priority": 0, // 优先级
      "projectInfoId": "", // 项目id
      "projectSectionId": "", // 标段id
      "relativeMilestoneWithDK": "", // 相对于隧道正线的里程冠号形式
      "relativeMilestoneWithFloat": "", // 相对于隧道正线的里程 分米
      "rgdID": "", // 基础平台工点id
      "rmodifyDate": "", // 基础平台修改日期
      "side1Type": 0, // 侧别（斜井、横洞、支洞：左0、右1）
      "side2Type": 0, // 侧别（平导、排烟通道、救援平导：左0、中1、右2）
      "sjkgDate": "", // 实际开工日期
      "sjkgDateStr": "", // 实际开工日期
      "startIntersectLineType": 0, // 起点相交线别
      "startMilestone": 0, // 起始里程 分米
      "startMilestoneWithDK": "", // 起始里程冠号形式
      "startMilestoneWithFloat": "", // 起始里程 米
      "startPrefix": "", // 起始冠号
      "statusFlag": 0, // 施工状态 0未开工 1建设中 2已完工
      "statusFlagStr": "", // 施工状态
      "synchronicTime": "", // 同步时间
      "tqzhDate": 0, // 提前滞后天数
      "tywcDate": "", // 推演完成日期
      "tywcDateStr": "", // 推演完成日期
      "useFlag": 0, // 逻辑删除 0删除 1在用
      "weekkwlength": 0, // 周开挖长度
      "ygEnd": 0, // 仰拱前端里程 分米
      "ygEndWithDK": "", // 仰拱前端里程 冠号形式
      "ygEndWithFloat": "", // 仰拱前端里程 米
      "ygPrefix": "", // 仰拱冠号
      "ygStart": 0, // 仰拱起始里程 分米
      "ygStartWithDK": "", // 仰拱起始里程 冠号形式
      "ygStartWithFloat": "", // 仰拱起始里程 米
      "ygWyAct": 0, // 仰拱围岩等级
      "ygbjAlert": 0, // 仰拱安全步距 长度 米
      "yxList": "", // 右线工点列表
      "zdList": "", // 正洞工点列表
      "zdxJhkgDate": "", // 指导性计划开挖时间
      "zdxJhkgDateStr": "", // 指导性计划开挖时间
      "zdxJhwcDate": "", // 指导性计划完成时间
      "zdxJhwcDateStr": "", // 指导性计划完成时间
      "zdxTqzhDate": 0, // 指导性提前滞后天数
      "zdxplanFootage": 0, // 指导性计划开累进尺 分米
      "zdxplanMilestone": 0, // 指导性计划掘进里程
      "zdxplanMilestoneWithDK": "", // 指导性计划掘进里程冠号形式
      "zdxtywcDate": "", // 指导性推演完成日期
      "zxList": "", // 左线工点列表
      "zzmEnd": 0, // 掌子面前端里程 分米
      "zzmEndWithDK": "", // 掌子面前端里程 冠号形式
      "zzmEndWithFloat": "", // 掌子面前端里程 米
      "zzmPrefix": "", // 掌子面冠号
      "zzmStart": 0, // 掌子面起始里程 分米
      "zzmStartWithDK": "", // 掌子面起始里程 冠号形式
      "zzmStartWithFloat": "" // 掌子面起始里程 米
    }
  ]
}
```

[返回目录](<../目录.md#tag-铁路工程管理平台-隧道形象化>)
